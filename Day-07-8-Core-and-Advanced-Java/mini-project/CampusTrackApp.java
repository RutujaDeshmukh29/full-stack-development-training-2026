import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Scanner;

/**
 * CampusTrack Java CLI - Main Application Entry Point
 *
 * Capstone mini-project uniting OOP, Collections, Generics, Lambdas & Streams,
 * Custom Exceptions, and File I/O CSV export.
 *
 * Usage:
 *   java CampusTrackApp --demo   Runs a non-interactive end-to-end showcase
 *   java CampusTrackApp          Starts the interactive CLI menu
 */
public class CampusTrackApp {

    private final StudentService service;

    public CampusTrackApp(StudentService service) {
        this.service = service;
    }

    public static void main(String[] args) {
        StudentService service = new StudentService();
        try {
            service.seedSampleCohort();
        } catch (ValidationException ex) {
            System.err.println("Failed to seed initial cohort: " + ex.getMessage());
            return;
        }

        CampusTrackApp app = new CampusTrackApp(service);
        boolean demoMode = false;
        for (String arg : args) {
            if ("--demo".equalsIgnoreCase(arg)) {
                demoMode = true;
                break;
            }
        }

        if (demoMode) {
            app.runDemoShowcase();
        } else {
            app.runInteractiveMenu();
        }
    }

    private void runDemoShowcase() {
        System.out.println("============================================================");
        System.out.println("  CampusTrack Java CLI  |  Automated Showcase (--demo)");
        System.out.println("============================================================");

        // 1. Create (Add)
        try {
            StudentRecord added = new StudentRecord(
                    "CT-106",
                    "Ananya Deshmukh",
                    "CSE",
                    9.40,
                    2026,
                    "READY",
                    Arrays.asList("Java", "JDBC", "React")
            );
            service.addStudent(added);
            System.out.println("\n[1. CREATE] Added student: " + added.getId() + " (" + added.getFullName() + ")");
        } catch (ValidationException ex) {
            System.err.println("Unexpected add error: " + ex.getMessage());
        }

        // 2. Read & Update & Delete
        Optional<StudentRecord> lookup = service.findById("CT-102");
        System.out.println("[2. READ]   Lookup CT-102 -> " + (lookup.isPresent() ? lookup.get().getFullName() : "Not found"));

        try {
            StudentRecord updated = service.updatePlacementStatus("CT-102", "PLACED");
            System.out.println("[3. UPDATE] Updated CT-102 status -> " + updated.getPlacementStatus());
        } catch (ValidationException ex) {
            System.err.println("Unexpected update error: " + ex.getMessage());
        }

        boolean removed = service.deleteStudent("CT-105");
        System.out.println("[4. DELETE] Removed CT-105 -> " + removed);

        // 3. Filter & Sort using Java Streams
        System.out.println("\n[5. FILTER & SORT] CSE Students (Raw):");
        printRecords(service.filterByBranch("CSE"));

        System.out.println("\n[6. SORTED COHORT] All Students Ranked by CGPA (Desc):");
        printRecords(service.getSortedByCgpaDesc());

        // 4. Analytics
        printAnalytics();

        // 5. Custom ValidationException test
        System.out.println("\n[8. EXCEPTION HANDLING] Testing ValidationException guards:");
        try {
            service.addStudent(new StudentRecord("CT-999", "Invalid Student", "CSE", 11.40, 2026, "READY", null));
        } catch (ValidationException ex) {
            System.out.println("  Caught ValidationException [field=" + ex.getFieldName() + "]: " + ex.getMessage());
        }
        try {
            service.updatePlacementStatus("CT-101", "UNKNOWN_STATE");
        } catch (ValidationException ex) {
            System.out.println("  Caught ValidationException [field=" + ex.getFieldName() + "]: " + ex.getMessage());
        }

        // 6. CSV Export & Read-Back Verification
        System.out.println("\n[9. CSV EXPORT] Exporting cohort report...");
        Path tempCsv = null;
        try {
            tempCsv = Files.createTempFile("campustrack-demo-", ".csv");
            int count = service.exportToCsv(tempCsv);
            System.out.println("  Exported " + count + " records to: " + tempCsv);
            List<String> lines = service.readCsvLines(tempCsv);
            System.out.println("  CSV Preview (" + lines.size() + " lines including header):");
            for (String line : lines) {
                System.out.println("    " + line);
            }
        } catch (IOException ex) {
            System.err.println("  CSV export failed: " + ex.getMessage());
        } finally {
            if (tempCsv != null) {
                try {
                    Files.deleteIfExists(tempCsv);
                    System.out.println("  Cleaned up temporary demo CSV file.");
                } catch (IOException ignored) {
                    // Best-effort cleanup
                }
            }
        }

        System.out.println("\nCampusTrack --demo showcase completed cleanly.");
    }

    private void runInteractiveMenu() {
        Scanner scanner = new Scanner(System.in);
        boolean running = true;

        System.out.println("==========================================");
        System.out.println("  Welcome to CampusTrack Java CLI");
        System.out.println("==========================================");

        while (running) {
            printMenu();
            System.out.print("Select option: ");
            String choice = scanner.nextLine().trim();

            try {
                if ("1".equals(choice)) {
                    printRecords(service.getAllStudents());
                } else if ("2".equals(choice)) {
                    handleAddInteractive(scanner);
                } else if ("3".equals(choice)) {
                    handleUpdateStatusInteractive(scanner);
                } else if ("4".equals(choice)) {
                    System.out.print("Enter Student ID to delete: ");
                    String id = scanner.nextLine().trim();
                    System.out.println(service.deleteStudent(id)
                            ? "Deleted student " + id.toUpperCase()
                            : "Student not found: " + id);
                } else if ("5".equals(choice)) {
                    System.out.print("Filter by branch (leave blank for all): ");
                    String branch = scanner.nextLine().trim();
                    List<StudentRecord> list = branch.isEmpty()
                            ? service.getSortedByCgpaDesc()
                            : service.filterByBranch(branch);
                    printRecords(list);
                } else if ("6".equals(choice)) {
                    printAnalytics();
                } else if ("7".equals(choice)) {
                    Path target = java.nio.file.Paths.get("campustrack-report.csv");
                    int count = service.exportToCsv(target);
                    System.out.println("Exported " + count + " records to " + target.toAbsolutePath());
                } else if ("0".equals(choice)) {
                    running = false;
                    System.out.println("Exiting CampusTrack CLI. Goodbye!");
                } else {
                    System.out.println("Invalid option. Please choose 0-7.");
                }
            } catch (ValidationException ex) {
                System.out.println("Validation error [" + ex.getFieldName() + "]: " + ex.getMessage());
            } catch (NumberFormatException ex) {
                System.out.println("Invalid numeric input: " + ex.getMessage());
            } catch (IOException ex) {
                System.out.println("File I/O error: " + ex.getMessage());
            }
        }
        scanner.close();
    }

    private void handleAddInteractive(Scanner scanner) throws ValidationException {
        System.out.print("Student ID (e.g. CT-110): ");
        String id = scanner.nextLine();
        System.out.print("Full Name: ");
        String name = scanner.nextLine();
        System.out.print("Branch (e.g. CSE/IT/ECE): ");
        String branch = scanner.nextLine();
        System.out.print("CGPA (0.0 - 10.0): ");
        double cgpa = Double.parseDouble(scanner.nextLine().trim());
        System.out.print("Graduation Year (2020 - 2035): ");
        int year = Integer.parseInt(scanner.nextLine().trim());
        System.out.print("Status (READY / PLACED / TRAINING): ");
        String status = scanner.nextLine();
        System.out.print("Skills (comma-separated): ");
        String skillsInput = scanner.nextLine();
        List<String> skills = Arrays.asList(skillsInput.split(","));

        StudentRecord record = new StudentRecord(id, name, branch, cgpa, year, status, skills);
        service.addStudent(record);
        System.out.println("Added: " + record.getDisplayLabel());
    }

    private void handleUpdateStatusInteractive(Scanner scanner) throws ValidationException {
        System.out.print("Enter Student ID: ");
        String id = scanner.nextLine();
        System.out.print("Enter new status (READY / PLACED / TRAINING): ");
        String status = scanner.nextLine();
        StudentRecord updated = service.updatePlacementStatus(id, status);
        System.out.println("Updated: " + updated.getDisplayLabel());
    }

    private void printMenu() {
        System.out.println("\n--- Menu ---");
        System.out.println("1. List All Students");
        System.out.println("2. Add Student");
        System.out.println("3. Update Placement Status");
        System.out.println("4. Delete Student");
        System.out.println("5. Filter by Branch / Sort by CGPA");
        System.out.println("6. Cohort Analytics Summary");
        System.out.println("7. Export CSV Report");
        System.out.println("0. Exit");
    }

    private void printRecords(List<StudentRecord> records) {
        if (records.isEmpty()) {
            System.out.println("  (No matching records)");
            return;
        }
        System.out.println("  ID      | Name               | Br   | CGPA | Year | Status   | Skills");
        System.out.println("  --------+--------------------+------+------+------+----------+-------------------------");
        for (StudentRecord record : records) {
            System.out.println("  " + record.getDisplayLabel());
        }
    }

    private void printAnalytics() {
        System.out.println("\n[7. COHORT ANALYTICS]");
        System.out.println("  Total Students      : " + service.getAllStudents().size());
        System.out.println("  Placement Ready     : " + service.countPlacementReady());

        Optional<StudentRecord> top = service.getTopPerformer();
        top.ifPresent(s -> System.out.printf("  Top Performer       : %s (%s, %.2f)%n",
                s.getFullName(), s.getBranch(), s.getCgpa()));

        System.out.println("  Avg CGPA by Branch  :");
        for (Map.Entry<String, Double> entry : service.getBranchAverageCgpa().entrySet()) {
            System.out.printf("    - %-4s : %.2f%n", entry.getKey(), entry.getValue());
        }

        System.out.println("  Status Distribution :");
        for (Map.Entry<String, Long> entry : service.getStatusCounts().entrySet()) {
            System.out.printf("    - %-8s : %d%n", entry.getKey(), entry.getValue());
        }
    }
}
