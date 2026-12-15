import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.TreeMap;
import java.util.stream.Collectors;

/**
 * CampusTrack Java CLI - StudentService
 *
 * Provides CRUD operations, Java Streams analytics, sorting/filtering,
 * and try-with-resources CSV report export.
 */
public class StudentService {

    private final Map<String, StudentRecord> registry = new LinkedHashMap<String, StudentRecord>();

    public void seedSampleCohort() throws ValidationException {
        addStudent(new StudentRecord("CT-101", "Aarav Kulkarni", "CSE", 9.15, 2026, "PLACED",
                Arrays.asList("Java", "Spring", "SQL")));
        addStudent(new StudentRecord("CT-102", "Meera Nair", "IT", 8.80, 2026, "READY",
                Arrays.asList("Java", "React", "PostgreSQL")));
        addStudent(new StudentRecord("CT-103", "Rohan Verma", "ECE", 7.45, 2026, "TRAINING",
                Arrays.asList("Core Java", "HTML", "CSS")));
        addStudent(new StudentRecord("CT-104", "Sneha Iyer", "CSE", 8.95, 2026, "READY",
                Arrays.asList("Java", "Streams", "Docker")));
        addStudent(new StudentRecord("CT-105", "Kabir Joshi", "IT", 6.85, 2027, "TRAINING",
                Arrays.asList("Java", "Bootstrap", "Git")));
    }

    public void addStudent(StudentRecord record) throws ValidationException {
        if (record == null) {
            throw new ValidationException("record", "Student record cannot be null.");
        }
        if (registry.containsKey(record.getId())) {
            throw new ValidationException("id", "Duplicate student ID: " + record.getId());
        }
        registry.put(record.getId(), record);
    }

    public List<StudentRecord> getAllStudents() {
        return new ArrayList<StudentRecord>(registry.values());
    }

    public Optional<StudentRecord> findById(String id) {
        if (id == null) {
            return Optional.empty();
        }
        return Optional.ofNullable(registry.get(id.trim().toUpperCase()));
    }

    public StudentRecord updatePlacementStatus(String id, String newStatus) throws ValidationException {
        StudentRecord record = findById(id)
                .orElseThrow(() -> new ValidationException("id", "Student not found: " + id));
        record.setPlacementStatus(newStatus);
        return record;
    }

    public boolean deleteStudent(String id) {
        if (id == null) {
            return false;
        }
        return registry.remove(id.trim().toUpperCase()) != null;
    }

    public List<StudentRecord> filterByBranch(String branch) {
        String target = branch == null ? "" : branch.trim().toUpperCase();
        return registry.values().stream()
                .filter(s -> s.getBranch().equals(target))
                .collect(Collectors.toList());
    }

    public List<StudentRecord> filterByMinCgpa(double minCgpa) {
        return registry.values().stream()
                .filter(s -> s.getCgpa() >= minCgpa)
                .collect(Collectors.toList());
    }

    public List<StudentRecord> getSortedByCgpaDesc() {
        return registry.values().stream()
                .sorted(Comparator.comparingDouble(StudentRecord::getCgpa).reversed()
                        .thenComparing(StudentRecord::getFullName))
                .collect(Collectors.toList());
    }

    public Map<String, Double> getBranchAverageCgpa() {
        return registry.values().stream()
                .collect(Collectors.groupingBy(
                        StudentRecord::getBranch,
                        TreeMap::new,
                        Collectors.averagingDouble(StudentRecord::getCgpa)
                ));
    }

    public Map<String, Long> getStatusCounts() {
        return registry.values().stream()
                .collect(Collectors.groupingBy(
                        StudentRecord::getPlacementStatus,
                        TreeMap::new,
                        Collectors.counting()
                ));
    }

    public long countPlacementReady() {
        return registry.values().stream()
                .filter(StudentRecord::isPlacementReady)
                .count();
    }

    public Optional<StudentRecord> getTopPerformer() {
        return registry.values().stream()
                .max(Comparator.comparingDouble(StudentRecord::getCgpa));
    }

    public int exportToCsv(Path outputPath) throws IOException {
        if (outputPath.getParent() != null) {
            Files.createDirectories(outputPath.getParent());
        }
        List<StudentRecord> snapshot = getAllStudents();
        try (BufferedWriter writer = Files.newBufferedWriter(outputPath, StandardCharsets.UTF_8)) {
            writer.write("id,full_name,branch,cgpa,graduation_year,placement_status,skills");
            writer.newLine();
            for (StudentRecord record : snapshot) {
                writer.write(record.toCsvRow());
                writer.newLine();
            }
        }
        return snapshot.size();
    }

    public List<String> readCsvLines(Path csvPath) throws IOException {
        List<String> lines = new ArrayList<String>();
        try (BufferedReader reader = Files.newBufferedReader(csvPath, StandardCharsets.UTF_8)) {
            String line;
            while ((line = reader.readLine()) != null) {
                lines.add(line);
            }
        }
        return lines;
    }
}
