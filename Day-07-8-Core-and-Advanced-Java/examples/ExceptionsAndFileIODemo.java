import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Day 07 - Core & Advanced Java
 * Example 3: ExceptionsAndFileIODemo.java
 *
 * Demonstrates:
 * - Custom checked exception (InvalidCgpaException)
 * - Checked vs unchecked exception handling (NumberFormatException / IllegalArgumentException)
 * - try-with-resources for automatic resource closing
 * - Writing and safely reading back a CSV report via java.nio.file
 */
public class ExceptionsAndFileIODemo {

    /**
     * Custom checked exception enforced at compile time.
     */
    static class InvalidCgpaException extends Exception {
        private final double attemptedValue;

        public InvalidCgpaException(double attemptedValue, String message) {
            super(message);
            this.attemptedValue = attemptedValue;
        }

        public double getAttemptedValue() {
            return attemptedValue;
        }
    }

    static class StudentScore {
        private final String id;
        private final String name;
        private final double cgpa;

        public StudentScore(String id, String name, double cgpa) throws InvalidCgpaException {
            if (id == null || id.trim().isEmpty()) {
                throw new IllegalArgumentException("Student ID must not be empty.");
            }
            if (cgpa < 0.0 || cgpa > 10.0) {
                throw new InvalidCgpaException(cgpa,
                        "CGPA out of valid range [0.0, 10.0]: " + cgpa);
            }
            this.id = id.trim();
            this.name = name.trim();
            this.cgpa = cgpa;
        }

        public String toCsvLine() {
            return id + "," + name + "," + String.format("%.2f", cgpa);
        }

        @Override
        public String toString() {
            return String.format("%s | %-15s | %.2f", id, name, cgpa);
        }
    }

    private static double parseCgpaSafely(String raw) throws InvalidCgpaException {
        try {
            double value = Double.parseDouble(raw.trim());
            if (value < 0.0 || value > 10.0) {
                throw new InvalidCgpaException(value, "Parsed CGPA out of bounds: " + value);
            }
            return value;
        } catch (NumberFormatException ex) {
            // Re-throw unchecked cause cleanly with context or handle gracefully
            throw new IllegalArgumentException("Non-numeric CGPA input: '" + raw + "'", ex);
        }
    }

    public static void main(String[] args) {
        System.out.println("=== Exceptions & File I/O (CSV) Demo ===");

        List<StudentScore> validScores = new ArrayList<StudentScore>();
        String[][] rawRows = {
                {"S101", "Aarav Kulkarni", "8.90"},
                {"S102", "Meera Nair", "9.35"},
                {"S103", "Bad Range", "10.80"},   // Triggers checked InvalidCgpaException
                {"S104", "Bad Number", "N/A"},    // Triggers unchecked IllegalArgumentException
                {"S105", "Riya Sen", "7.95"}
        };

        for (String[] row : rawRows) {
            try {
                double parsed = parseCgpaSafely(row[2]);
                validScores.add(new StudentScore(row[0], row[1], parsed));
            } catch (InvalidCgpaException ex) {
                System.out.println("[Checked Exception]   Skipped " + row[0]
                        + " (" + ex.getMessage() + ", value=" + ex.getAttemptedValue() + ")");
            } catch (IllegalArgumentException ex) {
                System.out.println("[Unchecked Exception] Skipped " + row[0]
                        + " (" + ex.getMessage() + ")");
            }
        }

        Path tempCsv = null;
        try {
            tempCsv = Files.createTempFile("campustrack-scores-", ".csv");

            // Write CSV using try-with-resources
            try (BufferedWriter writer = Files.newBufferedWriter(tempCsv, StandardCharsets.UTF_8)) {
                writer.write("id,name,cgpa");
                writer.newLine();
                for (StudentScore score : validScores) {
                    writer.write(score.toCsvLine());
                    writer.newLine();
                }
            }
            System.out.println("\nWrote " + validScores.size() + " valid rows to temp CSV: " + tempCsv);

            // Read CSV back safely using try-with-resources
            System.out.println("\n--- Reading Back CSV Report ---");
            try (BufferedReader reader = Files.newBufferedReader(tempCsv, StandardCharsets.UTF_8)) {
                String line;
                int lineNo = 0;
                while ((line = reader.readLine()) != null) {
                    lineNo++;
                    if (lineNo == 1) {
                        System.out.println("Header: " + line);
                        continue;
                    }
                    String[] parts = line.split(",");
                    if (parts.length == 3) {
                        System.out.printf("Row %d -> ID=%s, Name=%s, CGPA=%s%n",
                                lineNo - 1, parts[0], parts[1], parts[2]);
                    }
                }
            }
        } catch (IOException ex) {
            System.err.println("File I/O failure: " + ex.getMessage());
        } finally {
            if (tempCsv != null) {
                try {
                    Files.deleteIfExists(tempCsv);
                    System.out.println("Cleaned up temporary CSV file.");
                } catch (IOException ignored) {
                    // Best-effort cleanup
                }
            }
        }
    }
}
