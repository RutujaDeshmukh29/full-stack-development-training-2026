/**
 * CampusTrack Java CLI - Trackable Contract
 *
 * Defines a common contract for academic/placement records that can be
 * displayed, evaluated for placement readiness, and exported to CSV.
 */
public interface Trackable {

    String getId();

    String getDisplayLabel();

    boolean isPlacementReady();

    String toCsvRow();
}
