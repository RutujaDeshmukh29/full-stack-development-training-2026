import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * CampusTrack Java CLI - StudentRecord Domain Model
 *
 * Encapsulates a student's academic and placement profile with strict
 * validation and CSV serialization support.
 */
public class StudentRecord implements Trackable {

    public static final double MIN_READY_CGPA = 7.0;
    public static final Set<String> VALID_STATUSES = Collections.unmodifiableSet(
            new HashSet<String>(Arrays.asList("READY", "PLACED", "TRAINING"))
    );

    private final String id;
    private String fullName;
    private String branch;
    private double cgpa;
    private int graduationYear;
    private String placementStatus;
    private final List<String> skills;

    public StudentRecord(
            String id,
            String fullName,
            String branch,
            double cgpa,
            int graduationYear,
            String placementStatus,
            List<String> skills
    ) throws ValidationException {
        if (id == null || id.trim().isEmpty()) {
            throw new ValidationException("id", "Student ID cannot be blank.");
        }
        this.id = id.trim().toUpperCase();
        setFullName(fullName);
        setBranch(branch);
        setCgpa(cgpa);
        setGraduationYear(graduationYear);
        setPlacementStatus(placementStatus);
        this.skills = new ArrayList<String>();
        if (skills != null) {
            for (String skill : skills) {
                if (skill != null && !skill.trim().isEmpty()) {
                    this.skills.add(skill.trim());
                }
            }
        }
    }

    @Override
    public String getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) throws ValidationException {
        if (fullName == null || fullName.trim().length() < 2) {
            throw new ValidationException("fullName", "Full name must contain at least 2 characters.");
        }
        this.fullName = fullName.trim();
    }

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) throws ValidationException {
        if (branch == null || branch.trim().isEmpty()) {
            throw new ValidationException("branch", "Branch cannot be blank.");
        }
        this.branch = branch.trim().toUpperCase();
    }

    public double getCgpa() {
        return cgpa;
    }

    public void setCgpa(double cgpa) throws ValidationException {
        if (Double.isNaN(cgpa) || cgpa < 0.0 || cgpa > 10.0) {
            throw new ValidationException("cgpa",
                    "CGPA must be between 0.0 and 10.0 (received: " + cgpa + ").");
        }
        this.cgpa = cgpa;
    }

    public int getGraduationYear() {
        return graduationYear;
    }

    public void setGraduationYear(int graduationYear) throws ValidationException {
        if (graduationYear < 2020 || graduationYear > 2035) {
            throw new ValidationException("graduationYear",
                    "Graduation year must be between 2020 and 2035 (received: " + graduationYear + ").");
        }
        this.graduationYear = graduationYear;
    }

    public String getPlacementStatus() {
        return placementStatus;
    }

    public void setPlacementStatus(String placementStatus) throws ValidationException {
        if (placementStatus == null || placementStatus.trim().isEmpty()) {
            throw new ValidationException("placementStatus", "Placement status cannot be blank.");
        }
        String normalized = placementStatus.trim().toUpperCase();
        if (!VALID_STATUSES.contains(normalized)) {
            throw new ValidationException("placementStatus",
                    "Invalid status '" + placementStatus + "'. Allowed: " + VALID_STATUSES);
        }
        this.placementStatus = normalized;
    }

    public List<String> getSkills() {
        return Collections.unmodifiableList(skills);
    }

    @Override
    public boolean isPlacementReady() {
        return cgpa >= MIN_READY_CGPA
                && ("READY".equals(placementStatus) || "PLACED".equals(placementStatus));
    }

    @Override
    public String getDisplayLabel() {
        return String.format("%-7s | %-18s | %-4s | %.2f | %d | %-8s | Skills: %s",
                id,
                fullName,
                branch,
                cgpa,
                graduationYear,
                placementStatus,
                skills.isEmpty() ? "-" : String.join("; ", skills));
    }

    @Override
    public String toCsvRow() {
        String joinedSkills = String.join("|", skills);
        return String.join(",",
                escapeCsv(id),
                escapeCsv(fullName),
                escapeCsv(branch),
                String.format("%.2f", cgpa),
                String.valueOf(graduationYear),
                escapeCsv(placementStatus),
                escapeCsv(joinedSkills));
    }

    private static String escapeCsv(String value) {
        if (value == null) {
            return "";
        }
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }

    @Override
    public String toString() {
        return getDisplayLabel();
    }
}
