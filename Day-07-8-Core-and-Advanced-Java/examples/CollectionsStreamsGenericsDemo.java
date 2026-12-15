import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeSet;
import java.util.function.Predicate;
import java.util.stream.Collectors;

/**
 * Day 07 - Core & Advanced Java
 * Example 2: CollectionsStreamsGenericsDemo.java
 *
 * Demonstrates:
 * - ArrayList, HashMap, HashSet, TreeSet
 * - Custom generic Repository<T> class with Predicate filtering
 * - Comparator sorting with method references and lambdas
 * - Java 8 Streams: filter, map, sorted, collect(groupingBy, averagingDouble)
 */
public class CollectionsStreamsGenericsDemo {

    /**
     * Domain model representing a trainee profile.
     */
    static class Candidate {
        private final String id;
        private final String name;
        private final String branch;
        private final double cgpa;
        private final Set<String> skills;

        public Candidate(String id, String name, String branch, double cgpa, List<String> skills) {
            this.id = id;
            this.name = name;
            this.branch = branch;
            this.cgpa = cgpa;
            this.skills = new HashSet<String>(skills);
        }

        public String getId() {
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

        public Set<String> getSkills() {
            return skills;
        }

        @Override
        public String toString() {
            return String.format("%s (%s, %s, CGPA=%.2f)", name, id, branch, cgpa);
        }
    }

    /**
     * Generic in-memory repository demonstrating type-safe parameterized storage.
     */
    static class Repository<T> {
        private final List<T> items = new ArrayList<T>();

        public void add(T item) {
            if (item != null) {
                items.add(item);
            }
        }

        public List<T> findAll() {
            return new ArrayList<T>(items);
        }

        public List<T> findBy(Predicate<T> filter) {
            return items.stream()
                    .filter(filter)
                    .collect(Collectors.toList());
        }

        public int count() {
            return items.size();
        }
    }

    public static void main(String[] args) {
        System.out.println("=== Collections, Generics & Java 8 Streams Demo ===");

        Repository<Candidate> repo = new Repository<Candidate>();
        repo.add(new Candidate("C01", "Ananya Rao", "CSE", 9.10, Arrays.asList("Java", "SQL", "React")));
        repo.add(new Candidate("C02", "Devansh Patel", "IT", 8.45, Arrays.asList("Java", "Spring", "Docker")));
        repo.add(new Candidate("C03", "Sneha Iyer", "CSE", 8.85, Arrays.asList("Python", "SQL", "React")));
        repo.add(new Candidate("C04", "Kabir Joshi", "ECE", 7.60, Arrays.asList("Java", "HTML", "CSS")));
        repo.add(new Candidate("C05", "Nisha Verma", "IT", 9.25, Arrays.asList("Java", "React", "AWS")));

        // 1. HashSet & TreeSet for deduplicated and sorted unique skill catalog
        Set<String> uniqueSkillsHash = new HashSet<String>();
        for (Candidate c : repo.findAll()) {
            uniqueSkillsHash.addAll(c.getSkills());
        }
        Set<String> sortedSkillsTree = new TreeSet<String>(uniqueSkillsHash);
        System.out.println("\nUnique skills (HashSet size=" + uniqueSkillsHash.size() + "): " + uniqueSkillsHash);
        System.out.println("Sorted skills (TreeSet): " + sortedSkillsTree);

        // 2. HashMap for O(1) lookup by candidate ID
        Map<String, Candidate> indexById = new HashMap<String, Candidate>();
        for (Candidate c : repo.findAll()) {
            indexById.put(c.getId(), c);
        }
        System.out.println("\nLookup C03 via HashMap: " + indexById.get("C03"));

        // 3. Comparator sorting + Lambda filtering via generic Repository<T>
        List<Candidate> javaReady = repo.findBy(c -> c.getCgpa() >= 8.0 && c.getSkills().contains("Java"));
        javaReady.sort(Comparator.comparingDouble(Candidate::getCgpa).reversed()
                .thenComparing(Candidate::getName));

        System.out.println("\nJava Candidates with CGPA >= 8.0 (Sorted Desc):");
        javaReady.forEach(c -> System.out.println("  - " + c));

        // 4. Java Streams: map, groupingBy, averagingDouble
        List<String> topNames = repo.findAll().stream()
                .filter(c -> c.getCgpa() >= 8.8)
                .map(c -> c.getName().toUpperCase())
                .collect(Collectors.toList());
        System.out.println("\nTop Performers (CGPA >= 8.8): " + topNames);

        Map<String, Double> avgCgpaByBranch = repo.findAll().stream()
                .collect(Collectors.groupingBy(
                        Candidate::getBranch,
                        Collectors.averagingDouble(Candidate::getCgpa)
                ));

        System.out.println("\nAverage CGPA by Branch:");
        avgCgpaByBranch.forEach((branch, avg) ->
                System.out.printf("  - %-4s : %.2f%n", branch, avg));
    }
}
