/**
 * CampusTrack Java CLI - Custom Checked Exception
 *
 * Thrown whenever student input fails domain validation rules
 * (such as out-of-range CGPA, blank identifiers, or invalid status values).
 */
public class ValidationException extends Exception {

    private final String fieldName;

    public ValidationException(String fieldName, String message) {
        super(message);
        this.fieldName = fieldName;
    }

    public String getFieldName() {
        return fieldName;
    }
}
