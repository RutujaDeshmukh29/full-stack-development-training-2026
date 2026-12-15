import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Day 07 - Core & Advanced Java
 * Example 1: CoreJavaOOPDemo.java
 *
 * Demonstrates:
 * - Abstract base class (Person)
 * - Inheritance (Student extends Person, Mentor extends Person)
 * - Interface (Eligible)
 * - Encapsulation with constructor & setter validation
 * - Method overriding (@Override) and runtime polymorphism
 * - final constants/methods and static members
 */
public class CoreJavaOOPDemo {

    /**
     * Contract for candidates eligible for campus placement drives.
     */
    interface Eligible {
        boolean isEligibleForPlacement();

        String getEligibilityReason();
    }

    /**
     * Abstract base class representing a person in the training cohort.
     */
    static abstract class Person {
        public static final String INSTITUTION_CODE = "FSD-2026";
        private static int totalPersonsCreated = 0;

        private final String id;
        private String fullName;
        private String email;

        protected Person(String id, String fullName, String email) {
            if (id == null || id.trim().isEmpty()) {
                throw new IllegalArgumentException("ID cannot be blank.");
            }
            this.id = id.trim();
            setFullName(fullName);
            setEmail(email);
            totalPersonsCreated++;
        }

        public final String getId() {
            return id;
        }

        public String getFullName() {
            return fullName;
        }

        public void setFullName(String fullName) {
            if (fullName == null || fullName.trim().length() < 2) {
                throw new IllegalArgumentException("Full name must have at least 2 characters.");
            }
            this.fullName = fullName.trim();
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            if (email == null || !email.contains("@") || !email.contains(".")) {
                throw new IllegalArgumentException("Invalid email format: " + email);
            }
            this.email = email.trim().toLowerCase();
        }

        public static int getTotalPersonsCreated() {
            return totalPersonsCreated;
        }

        public abstract String getRoleSummary();

        @Override
        public String toString() {
            return String.format("[%s] %s (%s)", id, fullName, email);
        }
    }

    /**
     * Student subclass implementing the Eligible interface.
     */
    static class Student extends Person implements Eligible {
        public static final double MIN_PLACEMENT_CGPA = 7.0;
        public static final int MAX_ALLOWED_BACKLOGS = 0;

        private final String branch;
        private double cgpa;
        private int activeBacklogs;

        public Student(String id, String fullName, String email, String branch, double cgpa, int activeBacklogs) {
            super(id, fullName, email);
            if (branch == null || branch.trim().isEmpty()) {
                throw new IllegalArgumentException("Branch cannot be blank.");
            }
            this.branch = branch.trim().toUpperCase();
            setCgpa(cgpa);
            setActiveBacklogs(activeBacklogs);
        }

        public String getBranch() {
            return branch;
        }

        public double getCgpa() {
            return cgpa;
        }

        public void setCgpa(double cgpa) {
            if (cgpa < 0.0 || cgpa > 10.0) {
                throw new IllegalArgumentException("CGPA must be between 0.0 and 10.0, got: " + cgpa);
            }
            this.cgpa = cgpa;
        }

        public int getActiveBacklogs() {
            return activeBacklogs;
        }

        public void setActiveBacklogs(int activeBacklogs) {
            if (activeBacklogs < 0) {
                throw new IllegalArgumentException("Active backlogs cannot be negative.");
            }
            this.activeBacklogs = activeBacklogs;
        }

        @Override
        public boolean isEligibleForPlacement() {
            return cgpa >= MIN_PLACEMENT_CGPA && activeBacklogs <= MAX_ALLOWED_BACKLOGS;
        }

        @Override
        public String getEligibilityReason() {
            if (isEligibleForPlacement()) {
                return "Eligible (CGPA >= 7.0 and 0 backlogs)";
            }
            return String.format("Not eligible (CGPA=%.2f, backlogs=%d)", cgpa, activeBacklogs);
        }

        @Override
        public String getRoleSummary() {
            return String.format("Student | Branch: %s | CGPA: %.2f | %s",
                    branch, cgpa, getEligibilityReason());
        }
    }

    /**
     * Mentor subclass showing another Person specialization via polymorphism.
     */
    static final class Mentor extends Person {
        private final String specialty;

        public Mentor(String id, String fullName, String email, String specialty) {
            super(id, fullName, email);
            this.specialty = specialty;
        }

        @Override
        public String getRoleSummary() {
            return "Mentor  | Track: " + specialty + " | Cohort: " + INSTITUTION_CODE;
        }
    }

    public static void main(String[] args) {
        System.out.println("=== Core Java OOP & Polymorphism Demo ===");
        System.out.println("Institution Code: " + Person.INSTITUTION_CODE);

        List<Person> cohort = new ArrayList<Person>();
        Collections.addAll(
                cohort,
                new Student("STU-101", "Aarav Kulkarni", "aarav.k@campus.edu", "CSE", 8.95, 0),
                new Student("STU-102", "Meera Nair", "meera.n@campus.edu", "IT", 6.65, 0),
                new Student("STU-103", "Rohan Verma", "rohan.v@campus.edu", "ECE", 7.80, 1),
                new Mentor("MNT-01", "Priya Sharma", "priya.s@campus.edu", "Java & Spring Architecture")
        );

        System.out.println("\n--- Polymorphic Directory ---");
        for (Person person : cohort) {
            System.out.println(person);
            System.out.println("  -> " + person.getRoleSummary());
            if (person instanceof Eligible) {
                Eligible candidate = (Eligible) person;
                System.out.println("  -> Placement Eligible: " + candidate.isEligibleForPlacement());
            }
        }

        System.out.println("\n--- Encapsulation Validation Check ---");
        try {
            new Student("STU-999", "Invalid Student", "invalid-email", "CSE", 11.2, 0);
        } catch (IllegalArgumentException ex) {
            System.out.println("Caught validation error as expected: " + ex.getMessage());
        }

        System.out.println("\nTotal Person instances created: " + Person.getTotalPersonsCreated());
    }
}
