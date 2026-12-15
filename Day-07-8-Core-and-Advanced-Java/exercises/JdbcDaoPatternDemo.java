import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Day 07 - Core & Advanced Java
 * Exercise: JdbcDaoPatternDemo.java
 *
 * Complete runnable JDBC architecture simulation (zero external JAR dependencies)
 * illustrating how production Java apps interact with relational databases:
 * - Connection lifecycle (try-with-resources / AutoCloseable)
 * - PreparedStatement parameterized SQL placeholders (?) preventing SQL injection
 * - ResultSet cursor traversal (next(), getInt, getString, getDouble)
 * - DAO pattern (addStudent, findAll, updateStatus, deleteById)
 * - Transaction management with setAutoCommit(false), commit(), and rollback()
 *
 * Mapping to real java.sql API:
 *   SimulatedConnection        -> java.sql.Connection (via DriverManager / DataSource)
 *   SimulatedPreparedStatement -> java.sql.PreparedStatement
 *   SimulatedResultSet         -> java.sql.ResultSet
 */
public class JdbcDaoPatternDemo {

    // --- Domain Entity ---
    static class StudentEntity {
        private final int id;
        private final String name;
        private final String branch;
        private final double cgpa;
        private String status;

        public StudentEntity(int id, String name, String branch, double cgpa, String status) {
            this.id = id;
            this.name = name;
            this.branch = branch;
            this.cgpa = cgpa;
            this.status = status;
        }

        public int getId() {
            return id;
        }

        public String getName() {
            return name;
        }

        public String getBranch() {
            return branch;
        }

        public double getCgpa() {
            return cgpa;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public StudentEntity copy() {
            return new StudentEntity(id, name, branch, cgpa, status);
        }

        @Override
        public String toString() {
            return String.format("ID=%d | %-16s | %-3s | CGPA=%.2f | Status=%s",
                    id, name, branch, cgpa, status);
        }
    }

    // --- Simulated JDBC Infrastructure (mimics java.sql.*) ---

    static class SqlSimulationException extends RuntimeException {
        public SqlSimulationException(String message) {
            super(message);
        }
    }

    /**
     * In-memory table store supporting transactional snapshots (commit/rollback).
     */
    static class InMemoryDatabase {
        private final Map<Integer, StudentEntity> committedRows = new LinkedHashMap<Integer, StudentEntity>();

        synchronized Map<Integer, StudentEntity> snapshot() {
            Map<Integer, StudentEntity> copy = new LinkedHashMap<Integer, StudentEntity>();
            for (Map.Entry<Integer, StudentEntity> entry : committedRows.entrySet()) {
                copy.put(entry.getKey(), entry.getValue().copy());
            }
            return copy;
        }

        synchronized void replaceAll(Map<Integer, StudentEntity> newState) {
            committedRows.clear();
            for (Map.Entry<Integer, StudentEntity> entry : newState.entrySet()) {
                committedRows.put(entry.getKey(), entry.getValue().copy());
            }
        }
    }

    /**
     * Simulated ResultSet supporting cursor navigation and typed column getters.
     */
    static class SimulatedResultSet implements AutoCloseable {
        private final List<StudentEntity> rows;
        private int cursor = -1;
        private boolean closed = false;

        public SimulatedResultSet(List<StudentEntity> rows) {
            this.rows = rows;
        }

        public boolean next() {
            ensureOpen();
            cursor++;
            return cursor < rows.size();
        }

        public int getInt(String column) {
            ensureRow();
            if ("id".equalsIgnoreCase(column)) {
                return rows.get(cursor).getId();
            }
            throw new SqlSimulationException("Unknown int column: " + column);
        }

        public String getString(String column) {
            ensureRow();
            StudentEntity row = rows.get(cursor);
            if ("name".equalsIgnoreCase(column)) {
                return row.getName();
            }
            if ("branch".equalsIgnoreCase(column)) {
                return row.getBranch();
            }
            if ("status".equalsIgnoreCase(column)) {
                return row.getStatus();
            }
            throw new SqlSimulationException("Unknown String column: " + column);
        }

        public double getDouble(String column) {
            ensureRow();
            if ("cgpa".equalsIgnoreCase(column)) {
                return rows.get(cursor).getCgpa();
            }
            throw new SqlSimulationException("Unknown double column: " + column);
        }

        private void ensureOpen() {
            if (closed) {
                throw new SqlSimulationException("ResultSet is already closed.");
            }
        }

        private void ensureRow() {
            ensureOpen();
            if (cursor < 0 || cursor >= rows.size()) {
                throw new SqlSimulationException("ResultSet cursor out of bounds.");
            }
        }

        @Override
        public void close() {
            closed = true;
        }
    }

    /**
     * Simulated PreparedStatement enforcing bound parameters instead of raw string SQL concatenation.
     */
    static class SimulatedPreparedStatement implements AutoCloseable {
        private final SimulatedConnection connection;
        private final String sql;
        private final Map<Integer, Object> params = new LinkedHashMap<Integer, Object>();
        private boolean closed = false;

        public SimulatedPreparedStatement(SimulatedConnection connection, String sql) {
            this.connection = connection;
            this.sql = sql.trim();
        }

        public void setInt(int index, int value) {
            ensureOpen();
            params.put(index, value);
        }

        public void setString(int index, String value) {
            ensureOpen();
            params.put(index, value);
        }

        public void setDouble(int index, double value) {
            ensureOpen();
            params.put(index, value);
        }

        public int executeUpdate() {
            ensureOpen();
            return connection.executeUpdate(sql, params);
        }

        public SimulatedResultSet executeQuery() {
            ensureOpen();
            return connection.executeQuery(sql);
        }

        private void ensureOpen() {
            if (closed) {
                throw new SqlSimulationException("PreparedStatement is closed.");
            }
        }

        @Override
        public void close() {
            closed = true;
        }
    }

    /**
     * Simulated Connection managing AutoCommit, commit, rollback, and statement creation.
     */
    static class SimulatedConnection implements AutoCloseable {
        private final InMemoryDatabase db;
        private Map<Integer, StudentEntity> txWorkspace;
        private boolean autoCommit = true;
        private boolean closed = false;

        public SimulatedConnection(InMemoryDatabase db) {
            this.db = db;
            this.txWorkspace = db.snapshot();
            System.out.println("[JDBC] Connection opened (autoCommit=true).");
        }

        public void setAutoCommit(boolean autoCommit) {
            ensureOpen();
            if (!this.autoCommit && autoCommit) {
                commit();
            }
            this.autoCommit = autoCommit;
            this.txWorkspace = db.snapshot();
            System.out.println("[JDBC] setAutoCommit(" + autoCommit + ")");
        }

        public SimulatedPreparedStatement prepareStatement(String sql) {
            ensureOpen();
            return new SimulatedPreparedStatement(this, sql);
        }

        int executeUpdate(String sql, Map<Integer, Object> params) {
            ensureOpen();
            String upper = sql.toUpperCase();
            int affected = 0;

            if (upper.startsWith("INSERT INTO STUDENTS")) {
                int id = (Integer) params.get(1);
                String name = (String) params.get(2);
                String branch = (String) params.get(3);
                double cgpa = (Double) params.get(4);
                String status = (String) params.get(5);

                if (txWorkspace.containsKey(id)) {
                    throw new SqlSimulationException("PRIMARY KEY constraint failed for id=" + id);
                }
                if (cgpa < 0.0 || cgpa > 10.0) {
                    throw new SqlSimulationException("CHECK constraint failed for cgpa=" + cgpa);
                }
                // Parameter binding treats raw SQL-like strings safely as literal data
                txWorkspace.put(id, new StudentEntity(id, name, branch, cgpa, status));
                affected = 1;
            } else if (upper.startsWith("UPDATE STUDENTS SET STATUS")) {
                String newStatus = (String) params.get(1);
                int id = (Integer) params.get(2);
                StudentEntity existing = txWorkspace.get(id);
                if (existing != null) {
                    existing.setStatus(newStatus);
                    affected = 1;
                }
            } else if (upper.startsWith("DELETE FROM STUDENTS")) {
                int id = (Integer) params.get(1);
                if (txWorkspace.remove(id) != null) {
                    affected = 1;
                }
            } else {
                throw new SqlSimulationException("Unsupported SQL statement: " + sql);
            }

            if (autoCommit) {
                db.replaceAll(txWorkspace);
            }
            return affected;
        }

        SimulatedResultSet executeQuery(String sql) {
            ensureOpen();
            String upper = sql.toUpperCase();
            if (!upper.startsWith("SELECT")) {
                throw new SqlSimulationException("Expected SELECT query, got: " + sql);
            }
            Map<Integer, StudentEntity> source = autoCommit ? db.snapshot() : txWorkspace;
            List<StudentEntity> list = new ArrayList<StudentEntity>();
            for (StudentEntity entity : source.values()) {
                list.add(entity.copy());
            }
            return new SimulatedResultSet(list);
        }

        public void commit() {
            ensureOpen();
            db.replaceAll(txWorkspace);
            System.out.println("[JDBC] Transaction COMMITTED.");
        }

        public void rollback() {
            ensureOpen();
            this.txWorkspace = db.snapshot();
            System.out.println("[JDBC] Transaction ROLLED BACK to last committed state.");
        }

        private void ensureOpen() {
            if (closed) {
                throw new SqlSimulationException("Connection is closed.");
            }
        }

        @Override
        public void close() {
            if (!closed) {
                closed = true;
                System.out.println("[JDBC] Connection closed.");
            }
        }
    }

    // --- DAO Contract & JDBC Implementation ---

    interface StudentDao {
        int addStudent(StudentEntity student);

        List<StudentEntity> findAll();

        boolean updateStatus(int id, String newStatus);

        boolean deleteById(int id);
    }

    static class JdbcStudentDao implements StudentDao {
        private final SimulatedConnection conn;

        public JdbcStudentDao(SimulatedConnection conn) {
            this.conn = conn;
        }

        @Override
        public int addStudent(StudentEntity student) {
            String sql = "INSERT INTO students (id, name, branch, cgpa, status) VALUES (?, ?, ?, ?, ?)";
            try (SimulatedPreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setInt(1, student.getId());
                ps.setString(2, student.getName());
                ps.setString(3, student.getBranch());
                ps.setDouble(4, student.getCgpa());
                ps.setString(5, student.getStatus());
                return ps.executeUpdate();
            }
        }

        @Override
        public List<StudentEntity> findAll() {
            String sql = "SELECT id, name, branch, cgpa, status FROM students ORDER BY id";
            List<StudentEntity> results = new ArrayList<StudentEntity>();
            try (SimulatedPreparedStatement ps = conn.prepareStatement(sql);
                 SimulatedResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    results.add(new StudentEntity(
                            rs.getInt("id"),
                            rs.getString("name"),
                            rs.getString("branch"),
                            rs.getDouble("cgpa"),
                            rs.getString("status")
                    ));
                }
            }
            return results;
        }

        @Override
        public boolean updateStatus(int id, String newStatus) {
            String sql = "UPDATE students SET status = ? WHERE id = ?";
            try (SimulatedPreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setString(1, newStatus);
                ps.setInt(2, id);
                return ps.executeUpdate() > 0;
            }
        }

        @Override
        public boolean deleteById(int id) {
            String sql = "DELETE FROM students WHERE id = ?";
            try (SimulatedPreparedStatement ps = conn.prepareStatement(sql)) {
                ps.setInt(1, id);
                return ps.executeUpdate() > 0;
            }
        }
    }

    private static void printTable(String heading, List<StudentEntity> rows) {
        System.out.println("\n--- " + heading + " (" + rows.size() + " rows) ---");
        for (StudentEntity row : rows) {
            System.out.println("  " + row);
        }
    }

    public static void main(String[] args) {
        System.out.println("=== JDBC + DAO Pattern & Transaction Lifecycle Demo ===");
        InMemoryDatabase database = new InMemoryDatabase();

        try (SimulatedConnection conn = new SimulatedConnection(database)) {
            StudentDao dao = new JdbcStudentDao(conn);

            // 1. Atomic Transaction with COMMIT
            conn.setAutoCommit(false);
            try {
                dao.addStudent(new StudentEntity(101, "Aarav Kulkarni", "CSE", 8.95, "READY"));
                dao.addStudent(new StudentEntity(102, "Meera Nair", "IT", 9.20, "READY"));
                // Parameterized PreparedStatement stores SQL-injection payloads safely as literal text
                dao.addStudent(new StudentEntity(103, "Rohan'); DROP TABLE--", "ECE", 8.10, "TRAINING"));
                conn.commit();
            } catch (SqlSimulationException ex) {
                conn.rollback();
            }
            printTable("After Initial Commit", dao.findAll());

            // 2. Update & Delete via DAO
            conn.setAutoCommit(true);
            dao.updateStatus(101, "PLACED");
            dao.deleteById(103);
            printTable("After Update (101->PLACED) & Delete (103)", dao.findAll());

            // 3. Transaction ROLLBACK on mid-batch constraint failure
            System.out.println("\n--- Simulating Failed Multi-Step Transaction ---");
            conn.setAutoCommit(false);
            try {
                dao.addStudent(new StudentEntity(104, "Sneha Iyer", "CSE", 8.75, "READY"));
                System.out.println("Inserted temporary row 104 inside uncommitted transaction...");
                // Intentional duplicate PK (101) triggers rollback so 104 is NOT persisted
                dao.addStudent(new StudentEntity(101, "Duplicate Key", "IT", 7.50, "READY"));
                conn.commit();
            } catch (SqlSimulationException ex) {
                System.out.println("Caught SQL error: " + ex.getMessage());
                conn.rollback();
            }

            printTable("Final Database State (104 cleanly rolled back)", dao.findAll());
        }
    }
}
