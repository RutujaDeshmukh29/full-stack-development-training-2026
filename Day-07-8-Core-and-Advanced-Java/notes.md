# 📝 Day 07–08 Notes — Core & Advanced Java

> **Date:** 15–16 December 2026  
> **Program:** Full Stack Development Training 2026 (MET Bhujbal Knowledge City — Dept. of AI & DS)  
> **Topic:** JVM/JRE/JDK Architecture, Core Java OOP, Strings, Exceptions, File I/O & NIO, Collections, Generics, Lambdas & Streams, Multithreading, JDBC 7-Step Flow & DAO Pattern, and Java Full Stack Bridge (Servlets/JSP, Hibernate/JPA, Spring Boot)

---

## 📑 Table of Contents

1. [JVM, JRE, JDK & Bytecode Compilation Flow](#1-jvm-jre-jdk--bytecode-compilation-flow)
2. [Data Types, Type Casting & Control Flow](#2-data-types-type-casting--control-flow)
3. [Object-Oriented Programming (The 4 Pillars)](#3-object-oriented-programming-the-4-pillars)
4. [Core Keywords: `static`, `final`, `super` & `this`](#4-core-keywords-static-final-super--this)
5. [Strings: `String`, `StringBuilder` & `StringBuffer`](#5-strings-string-stringbuilder--stringbuffer)
6. [Exception Handling & Custom Exceptions](#6-exception-handling--custom-exceptions)
7. [File I/O & Java NIO (`BufferedReader`, `BufferedWriter`, `Files`)](#7-file-io--java-nio-bufferedreader-bufferedwriter-files)
8. [Collections Framework & `Comparable` vs `Comparator`](#8-collections-framework--comparable-vs-comparator)
9. [Generics, Lambdas, Functional Interfaces & Stream API](#9-generics-lambdas-functional-interfaces--stream-api)
10. [Multithreading & Concurrency (`ExecutorService`, `Callable`, `synchronized`)](#10-multithreading--concurrency-executorservice-callable-synchronized)
11. [JDBC 7-Step Flow, Transactions & DAO Pattern](#11-jdbc-7-step-flow-transactions--dao-pattern)
12. [Bridging to Java Full Stack: Servlets/JSP, Hibernate/JPA & Spring Boot](#12-bridging-to-java-full-stack-servletsjsp-hibernatejpa--spring-boot)
13. [Interview Quick-Fire Q&A & Revision Checklist](#13-interview-quick-fire-qa--revision-checklist)

---

## 1. JVM, JRE, JDK & Bytecode Compilation Flow

Java achieves **"Write Once, Run Anywhere" (WORA)** because `javac` compiles human-readable `.java` source code into platform-neutral **`.class` bytecode**, which the **JVM** executes on any OS (Windows, Linux, macOS).

### JDK vs. JRE vs. JVM

| Component | Full Form | What It Contains | Who Needs It? |
|---|---|---|---|
| **JVM** | Java Virtual Machine | ClassLoader, Bytecode Verifier, Runtime Memory (Heap, Stack, Method Area), Execution Engine (Interpreter + JIT Compiler), Garbage Collector | Executes `.class` bytecode |
| **JRE** | Java Runtime Environment | **JVM** + core runtime libraries (`java.lang`, `java.util`, `java.sql`, `rt.jar` / modules) | End users running compiled Java apps |
| **JDK** | Java Development Kit | **JRE** + developer tools (`javac` compiler, `javadoc`, `jar`, `jdb`, `jshell`) | Developers writing and compiling Java |

### Compilation & Execution Flow

```mermaid
flowchart LR
    SRC["HelloWorld.java<br/>(Source Code)"] -->|javac --release 8| BYTE["HelloWorld.class<br/>(Platform-Neutral Bytecode)"]
    BYTE --> CL["ClassLoader<br/>(Loads .class into memory)"]
    CL --> BV["Bytecode Verifier<br/>(Checks stack & type safety)"]
    BV --> EE["Execution Engine<br/>(Interpreter + JIT Compiler)"]
    EE --> OS["Native Machine Code<br/>(Windows / Linux / macOS)"]
```

In [`examples/HelloWorld.java`](./examples/HelloWorld.java), `public static void main(String[] args)` serves as the entry point invoked by the JVM, reading runtime properties such as `System.getProperty("java.version")` and `System.getProperty("os.name")`.

> **Compatibility Tip:** Compiling with `javac --release 8` on JDK 17 generates Java 8 bytecode (class file version 52.0) that executes cleanly on both **JRE 8** and **JDK 17+**.

---

## 2. Data Types, Type Casting & Control Flow

### Primitive vs. Reference Types

| Category | Types | Size / Notes | Wrapper Class |
|---|---|---|---|
| **Integer** | `byte`, `short`, `int`, `long` | 1, 2, 4, 8 bytes (`100L` for `long`) | `Byte`, `Short`, `Integer`, `Long` |
| **Floating-Point** | `float`, `double` | 4, 8 bytes (`double` is default for decimals like CGPA) | `Float`, `Double` |
| **Character** | `char` | 2 bytes (Unicode UTF-16, single quotes `'A'`) | `Character` |
| **Boolean** | `boolean` | `true` or `false` | `Boolean` |
| **Reference** | Classes, Interfaces, Arrays, `String`, `List<T>` | Store heap object references (`null` allowed) | — |

- **Widening (Implicit):** `int -> long -> float -> double` (no data loss).
- **Narrowing (Explicit):** `(int) 9.85` truncates to `9` and requires an explicit cast.
- **Autoboxing / Unboxing:** Java automatically converts between primitives and wrappers (e.g., `int` ↔ `Integer` in `Map<Integer, StudentEntity>` in [`exercises/JdbcDaoPatternDemo.java`](./exercises/JdbcDaoPatternDemo.java)).

### Control Flow Summary

- **Decision Making:** `if / else if / else`, `switch` (supports `int`, `String`, `enum`), and ternary `cond ? a : b`.
- **Loops:**
  - `for (int i = 0; i < n; i++)` — index-controlled iteration.
  - Enhanced `for (StudentRecord record : records)` — clean read traversal over arrays and `Iterable` collections (used in [`mini-project/CampusTrackApp.java`](./mini-project/CampusTrackApp.java)).
  - `while (running)` — menu loops where iteration count is unknown beforehand.
  - `do { ... } while (cond)` — guaranteed to run at least once.
  - `break` exits the nearest loop/switch; `continue` skips to the next iteration (e.g., skipping the CSV header row in [`examples/ExceptionsAndFileIODemo.java`](./examples/ExceptionsAndFileIODemo.java)).

---

## 3. Object-Oriented Programming (The 4 Pillars)

All four OOP pillars are modeled cleanly in [`examples/CoreJavaOOPDemo.java`](./examples/CoreJavaOOPDemo.java) and [`mini-project/StudentRecord.java`](./mini-project/StudentRecord.java).

### 1. Encapsulation
Bundling fields and behavior together while hiding internal state behind `private` fields and validating updates inside constructors and `public` setters:

```java
// From examples/CoreJavaOOPDemo.java
public void setCgpa(double cgpa) {
    if (cgpa < 0.0 || cgpa > 10.0) {
        throw new IllegalArgumentException("CGPA must be between 0.0 and 10.0, got: " + cgpa);
    }
    this.cgpa = cgpa;
}
```

Similarly, [`mini-project/StudentRecord.java`](./mini-project/StudentRecord.java) returns `Collections.unmodifiableList(skills)` from `getSkills()` so external callers cannot mutate the internal list directly.

### 2. Inheritance
A subclass (`Student`, `Mentor`) reuses and extends fields/methods from a parent class (`Person`) using `extends`, representing an **IS-A** relationship:
- `Student extends Person` inherits `id`, `fullName`, `email`, and `toString()`, and initializes the parent via `super(id, fullName, email)`.
- Java supports **single, multilevel, and hierarchical** class inheritance, and **multiple interface implementation** (`class Student extends Person implements Eligible`).

### 3. Polymorphism

| Type | Resolved At | Mechanism | Example |
|---|---|---|---|
| **Compile-Time (Static)** | Compile time | **Method Overloading** (same method name, different parameter list) | Multiple `String.valueOf(...)` or overloaded constructors |
| **Runtime (Dynamic)** | Runtime | **Method Overriding** (`@Override` in subclass + parent reference) | `for (Person p : cohort) { p.getRoleSummary(); }` invokes `Student` or `Mentor` dynamically |

```java
// From examples/CoreJavaOOPDemo.java
List<Person> cohort = new ArrayList<Person>();
cohort.add(new Student("STU-101", "Aarav Kulkarni", "aarav.k@campus.edu", "CSE", 8.95, 0));
cohort.add(new Mentor("MNT-01", "Priya Sharma", "priya.s@campus.edu", "Java & Spring Architecture"));

for (Person person : cohort) {
    System.out.println("  -> " + person.getRoleSummary()); // Runtime polymorphism!
}
```

### 4. Abstraction (Abstract Classes vs. Interfaces)
Hiding implementation complexity and exposing only contracts:

| Feature | Abstract Class (`abstract class Person`) | Interface (`interface Eligible` / `Trackable`) |
|---|---|---|
| **Instantiation** | Cannot be instantiated directly | Cannot be instantiated directly |
| **State & Constructors** | Can have instance fields and constructors (`protected Person(...)`) | Only `public static final` constants; no constructors |
| **Methods** | Mix of `abstract` and concrete methods | Abstract methods by default (`default` & `static` allowed in Java 8+) |
| **Inheritance** | A class can `extends` only **one** abstract class | A class can `implements` **multiple** interfaces |
| **Best Used For** | Shared base identity & state (`Person` -> `Student`, `Mentor`) | Capability contracts across unrelated types (`Trackable`, `Eligible`) |

---

## 4. Core Keywords: `static`, `final`, `super` & `this`

| Keyword | Usage & Meaning | Example in Our Codebase |
|---|---|---|
| **`static`** | Belongs to the **class**, shared across all instances; accessible without creating an object | `Person.INSTITUTION_CODE`, `Person.getTotalPersonsCreated()`, `StudentRecord.MIN_READY_CGPA` |
| **`final`** | **Variable:** constant reference/value (`private final String id;`)<br>**Method:** cannot be overridden (`public final String getId()`)<br>**Class:** cannot be subclassed (`static final class Mentor`) | [`examples/CoreJavaOOPDemo.java`](./examples/CoreJavaOOPDemo.java) |
| **`super`** | Calls parent constructor (`super(id, fullName, email)`) or accesses overridden parent members | `Student` and `Mentor` constructors in `CoreJavaOOPDemo.java` |
| **`this`** | Refers to the current object instance (disambiguates `this.cgpa = cgpa;`) or chains constructors (`this(...)`) | All domain models (`Student`, `StudentRecord`, `StudentEntity`) |

---

## 5. Strings: `String`, `StringBuilder` & `StringBuffer`

### `String` Immutability & String Pool
- `String` objects are **immutable**—every concatenation (`+`), `.trim()`, or `.toUpperCase()` creates a new `String` object.
- String literals (`"CSE"`) are stored in the **String Constant Pool** inside the Heap to save memory.
- **Comparison rule:** Use **`.equals()`** (or `.equalsIgnoreCase()`) to compare text content (`"READY".equals(placementStatus)`), **never `==`** (which compares memory references). Notice `"READY".equals(status)` also prevents `NullPointerException` if `status` is `null`.

### `String` vs. `StringBuilder` vs. `StringBuffer`

| Class | Mutability | Thread-Safe (`synchronized`)? | Performance | When to Use |
|---|---|---|---|---|
| **`String`** | Immutable | Yes (by immutability) | Slow in loops | Fixed text, Map keys, constants |
| **`StringBuilder`** | Mutable | No | **Fastest** | Building dynamic strings/CSV/logs in a single thread |
| **`StringBuffer`** | Mutable | Yes (`synchronized` methods) | Slower than `StringBuilder` | Legacy multi-threaded string building |

In [`mini-project/StudentRecord.java`](./mini-project/StudentRecord.java), `String.join(",", ...)` and `escapeCsv(...)` cleanly assemble CSV rows without scattered manual `+` loops.

---

## 6. Exception Handling & Custom Exceptions

### `Throwable` Hierarchy

```text
java.lang.Throwable
├── java.lang.Error                 (Serious JVM failures: OutOfMemoryError, StackOverflowError — do not catch)
└── java.lang.Exception
    ├── Checked Exceptions          (Compile-time enforced: IOException, SQLException, ValidationException)
    └── RuntimeException (Unchecked)(Logic/input bugs: NullPointerException, IllegalArgumentException, NumberFormatException)
```

### Checked vs. Unchecked Exceptions & `throw` / `throws`

| Concept | Checked Exception | Unchecked Exception |
|---|---|---|
| **Base Class** | Extends `Exception` (excluding `RuntimeException`) | Extends `RuntimeException` |
| **Compiler Check** | Must be handled (`try-catch`) or declared (`throws`) | Optional to catch or declare |
| **Example in Repo** | `InvalidCgpaException` ([`ExceptionsAndFileIODemo.java`](./examples/ExceptionsAndFileIODemo.java)), `ValidationException` ([`ValidationException.java`](./mini-project/ValidationException.java)) | `IllegalArgumentException`, `NumberFormatException`, `SqlSimulationException` ([`JdbcDaoPatternDemo.java`](./exercises/JdbcDaoPatternDemo.java)) |

- **`throw`**: Actively throws an exception instance (`throw new ValidationException("cgpa", ...)`).
- **`throws`**: Declares in a method signature that the caller must handle the checked exception (`public void setCgpa(double cgpa) throws ValidationException`).
- **`try-catch-finally`**: `finally` always executes (even if an exception occurs) for cleanup such as deleting temp files (`Files.deleteIfExists(tempCsv)`).
- **`try-with-resources`**: Any class implementing `AutoCloseable` (such as `BufferedReader`, `BufferedWriter`, `SimulatedConnection`, `SimulatedPreparedStatement`, `SimulatedResultSet`) is closed automatically when the `try (...)` block exits, preventing resource leaks.

```java
// Custom Checked Exception — mini-project/ValidationException.java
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
```

---

## 7. File I/O & Java NIO (`BufferedReader`, `BufferedWriter`, `Files`)

Modern Java pairs **`java.io` buffered streams** with **`java.nio.file`** (`Path`, `Paths`, `Files`) and explicit `StandardCharsets.UTF_8` encoding:

- `Files.createDirectories(outputPath.getParent())` — safely creates missing parent folders.
- `Files.newBufferedWriter(path, StandardCharsets.UTF_8)` — opens a buffered UTF-8 writer.
- `Files.newBufferedReader(path, StandardCharsets.UTF_8)` — reads lines efficiently via `readLine()`.
- `Files.createTempFile(prefix, suffix)` & `Files.deleteIfExists(path)` — clean test/demo file handling without leaving artifacts behind.

```java
// From mini-project/StudentService.java
try (BufferedWriter writer = Files.newBufferedWriter(outputPath, StandardCharsets.UTF_8)) {
    writer.write("id,full_name,branch,cgpa,graduation_year,placement_status,skills");
    writer.newLine();
    for (StudentRecord record : snapshot) {
        writer.write(record.toCsvRow());
        writer.newLine();
    }
}
```

---

## 8. Collections Framework & `Comparable` vs `Comparator`

The Java Collections Framework (`java.util`) provides standardized, generic data structures:

```text
Collection<E>                                 Map<K, V> (Key -> Value, not a Collection)
├── List<E>   (Ordered, allows duplicates)    ├── HashMap<K, V>       (O(1) avg lookup, unordered)
│   ├── ArrayList<E>  (Fast random access)    ├── LinkedHashMap<K, V> (Preserves insertion order)
│   └── LinkedList<E> (Fast head/tail insert) └── TreeMap<K, V>       (Sorted by key)
├── Set<E>    (Unique elements, no dupes)
│   ├── HashSet<E>    (Fast O(1) uniqueness)
│   └── TreeSet<E>    (Sorted unique elements)
└── Queue<E>  (FIFO / Priority ordering)
    ├── ArrayDeque<E> (Fast double-ended queue)
    └── PriorityQueue<E> (Min-heap ordering)
```

### Real Usage in Our Codebase
- **`ArrayList<T>`**: Backing store in `Repository<T>` ([`CollectionsStreamsGenericsDemo.java`](./examples/CollectionsStreamsGenericsDemo.java)) and `List<Future<Double>>` ([`MultithreadingDemo.java`](./examples/MultithreadingDemo.java)).
- **`HashSet<String>` & `TreeSet<String>`**: Deduplicating candidate skills and sorting them alphabetically in `CollectionsStreamsGenericsDemo.java`.
- **`HashMap<String, Candidate>`**: $O(1)$ ID lookup (`indexById.get("C03")`).
- **`LinkedHashMap<String, StudentRecord>`**: Preserves student insertion order in `StudentService.java` and `JdbcDaoPatternDemo.java`.
- **`TreeMap<String, ...>`**: Keeps branch analytics and status distributions sorted alphabetically by key in `StudentService.java`.

### `Comparable<T>` vs. `Comparator<T>`

| Aspect | `Comparable<T>` (`java.lang`) | `Comparator<T>` (`java.util`) |
|---|---|---|
| **Purpose** | Defines a class's **natural (default) sort order** | Defines **external / custom / multiple sort orders** |
| **Method** | `int compareTo(T other)` inside the entity class | `int compare(T o1, T o2)` or Java 8 builders |
| **Flexibility** | Only 1 natural ordering per class | Unlimited comparators (by CGPA, name, branch, etc.) |
| **Java 8 Style** | `Collections.sort(list)` | `Comparator.comparingDouble(StudentRecord::getCgpa).reversed().thenComparing(StudentRecord::getFullName)` |

---

## 9. Generics, Lambdas, Functional Interfaces & Stream API

### Generics (`<T>`)
Generics move type checking from **runtime** (`ClassCastException`) to **compile time**. In [`examples/CollectionsStreamsGenericsDemo.java`](./examples/CollectionsStreamsGenericsDemo.java), `Repository<T>` works for any domain entity while preserving full type safety:

```java
static class Repository<T> {
    private final List<T> items = new ArrayList<T>();
    public List<T> findBy(Predicate<T> filter) {
        return items.stream().filter(filter).collect(Collectors.toList());
    }
}
```

- **Bounded Type Parameters:** `<T extends Number>` restricts `T` to `Number` subclasses.
- **Wildcards (PECS — Producer `extends`, Consumer `super`):**
  - `List<? extends Person>` reads `Person` items safely.
  - `List<? super Student>` accepts `Student` additions safely.

### Functional Interfaces & Lambda Expressions
A **Functional Interface** (`@FunctionalInterface`) has **exactly one abstract method**, enabling concise lambda syntax `(params) -> expression`:

| Functional Interface (`java.util.function`) | Method Signature | Purpose |
|---|---|---|
| **`Predicate<T>`** | `boolean test(T t)` | Filtering (`c -> c.getCgpa() >= 8.0`) |
| **`Function<T, R>`** | `R apply(T t)` | Mapping/transforming (`c -> c.getName().toUpperCase()`) |
| **`Consumer<T>`** | `void accept(T t)` | Performing an action (`c -> System.out.println(c)`) |
| **`Supplier<T>`** | `T get()` | Lazy object creation (`TreeMap::new`) |

### Java 8 Stream API & `Optional<T>`
A **Stream** is a declarative data pipeline (**Source → Intermediate Ops (lazy) → Terminal Op (eager)**):

```java
// From mini-project/StudentService.java
public Map<String, Double> getBranchAverageCgpa() {
    return registry.values().stream()
            .collect(Collectors.groupingBy(
                    StudentRecord::getBranch,
                    TreeMap::new,
                    Collectors.averagingDouble(StudentRecord::getCgpa)
            ));
}
```

- **Intermediate Operations (return a new `Stream`):** `filter()`, `map()`, `sorted()`, `distinct()`, `limit()`.
- **Terminal Operations (produce a result):** `collect()`, `count()`, `max()`, `forEach()`, `findFirst()`.
- **`Optional<T>`** eliminates `NullPointerException` by explicitly modeling absent values (`findById(id)` returns `Optional<StudentRecord>`, consumed via `isPresent()`, `ifPresent(...)`, or `.orElseThrow(...)`).

---

## 10. Multithreading & Concurrency (`ExecutorService`, `Callable`, `synchronized`)

### Thread Lifecycle
`NEW` → `RUNNABLE` (after `.start()`) → `RUNNING` / `TIMED_WAITING` (`Thread.sleep`) / `BLOCKED` (waiting for monitor lock) → `TERMINATED`.

### Creating & Running Concurrent Work

| Approach | Return Value? | Checked Exceptions? | Best Practice |
|---|---|---|---|
| `extends Thread` | No (`void run()`) | No | Avoid — consumes single inheritance slot |
| `implements Runnable` | No (`void run()`) | No | Good for fire-and-forget tasks (`AuditLogTask`) |
| `implements Callable<T>` | Yes (`Future<T>`) | Yes (`throws Exception`) | **Preferred** for parallel computations returning results (`BatchGradingTask`) |

### Thread Pools (`ExecutorService`) & `synchronized`
Creating raw threads for every task is expensive. [`examples/MultithreadingDemo.java`](./examples/MultithreadingDemo.java) uses `Executors.newFixedThreadPool(3)` to reuse worker threads, collect `Future<Double>` results, protect shared state (`processedCount`, `totalScore`) with **`synchronized`** methods to prevent **race conditions**, and shut down cleanly:

```java
// From examples/MultithreadingDemo.java
public synchronized void recordScore(double score) {
    processedCount++;
    totalScore += score;
}
```

**Graceful Pool Shutdown Pattern:**
1. `pool.shutdown()` — stops accepting new tasks, finishes queued work.
2. `pool.awaitTermination(5, TimeUnit.SECONDS)` — waits for completion.
3. `pool.shutdownNow()` — interrupts stuck workers if timeout elapses.

---

## 11. JDBC 7-Step Flow, Transactions & DAO Pattern

**JDBC (Java Database Connectivity)** is the standard `java.sql` API connecting Java applications to relational databases (MySQL, PostgreSQL, SQLite, Oracle).

### The Classic JDBC 7-Step Flow

| Step | Action | `java.sql` API / Pattern |
|:---:|---|---|
| **1** | **Import `java.sql.*`** | `import java.sql.*;` |
| **2** | **Load / Register Driver** | Auto-discovered via `ServiceLoader` in JDBC 4.0+ (or `Class.forName(...)`) |
| **3** | **Open `Connection`** | `DriverManager.getConnection(url, user, pass)` or `DataSource` pool (HikariCP) |
| **4** | **Create `PreparedStatement`** | `conn.prepareStatement("INSERT INTO students (...) VALUES (?, ?, ?, ?, ?)")` |
| **5** | **Execute SQL** | `ps.executeUpdate()` (DML `INSERT`/`UPDATE`/`DELETE`) or `ps.executeQuery()` (`SELECT`) |
| **6** | **Process `ResultSet`** | `while (rs.next()) { rs.getInt("id"); rs.getString("name"); ... }` |
| **7** | **Close Resources** | Automatic via **`try-with-resources`** (`ResultSet`, `PreparedStatement`, `Connection`) |

### `PreparedStatement` vs. `Statement` (Preventing SQL Injection)
- **Never** concatenate user input into raw SQL (`"SELECT * FROM students WHERE name = '" + input + "'"`) — an input like `"Rohan'); DROP TABLE--"` can hijack the SQL query!
- **`PreparedStatement`** pre-compiles the SQL template and binds `?` parameters strictly as literal data values, neutralizing SQL injection and improving query plan caching.

### Transactions (`commit` & `rollback`) & DAO Pattern
In [`exercises/JdbcDaoPatternDemo.java`](./exercises/JdbcDaoPatternDemo.java), `JdbcStudentDao` isolates all SQL behind a clean `StudentDao` interface (`addStudent`, `findAll`, `updateStatus`, `deleteById`) and demonstrates **ACID transactions**:

```java
// From exercises/JdbcDaoPatternDemo.java
conn.setAutoCommit(false); // Begin atomic unit of work
try {
    dao.addStudent(new StudentEntity(104, "Sneha Iyer", "CSE", 8.75, "READY"));
    dao.addStudent(new StudentEntity(101, "Duplicate Key", "IT", 7.50, "READY")); // Fails PK!
    conn.commit();
} catch (SqlSimulationException ex) {
    conn.rollback(); // Row 104 is cleanly rolled back — zero partial writes!
}
```

---

## 12. Bridging to Java Full Stack: Servlets/JSP, Hibernate/JPA & Spring Boot

Everything from Day 07–08 feeds directly into enterprise **Java Full Stack** backends that pair with our **React JS** frontends from [Day 06](../Day-06-React-JS/README.md):

| Layer | Technology | How It Builds on Day 07–08 Core & Advanced Java |
|---|---|---|
| **Web / HTTP Layer** | **Servlets & JSP** | Foundation of Java web servers (Tomcat). Servlets follow a 3-stage lifecycle (`init()` → `service()` / `doGet()` / `doPost()` → `destroy()`), processing `HttpServletRequest` and `HttpServletResponse`. JSP renders server-side views, while modern apps return JSON instead. |
| **ORM / Persistence** | **Hibernate / JPA** | Replaces manual `ResultSet` mapping and repetitive `JdbcStudentDao` SQL with annotations (`@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@ManyToOne`) and `JpaRepository<Student, Integer>`. |
| **API & Microservices** | **Spring Boot REST APIs** | Uses Annotations + IoC / Dependency Injection (`@SpringBootApplication`, `@RestController`, `@Service`, `@Repository`), exposing JSON endpoints (`@GetMapping`, `@PostMapping`) consumed by React via `fetch()` / Axios. |

```mermaid
flowchart LR
    UI["React 19 Frontend<br/>(Day 06)"] -->|HTTP / JSON| API["Spring Boot @RestController<br/>(@GetMapping / @PostMapping)"]
    API --> SVC["@Service Business Layer<br/>(Streams, Optional, Validation)"]
    SVC --> REPO["JPA / Hibernate or JDBC DAO<br/>(Entity / PreparedStatement)"]
    REPO --> DB["Relational Database<br/>(MySQL / PostgreSQL / SQLite - Day 05)"]
```

---

## 13. Interview Quick-Fire Q&A & Revision Checklist

### Top Interview Questions
1. **Why is `String` immutable in Java?**  
   For String Pool memory sharing, thread safety, `HashMap` key hashcode caching, and security (file paths, DB URLs, class names cannot be mutated after validation).
2. **Difference between `HashMap` and `LinkedHashMap` vs `TreeMap`?**  
   `HashMap` gives $O(1)$ average access with no order guarantee; `LinkedHashMap` preserves insertion order; `TreeMap` maintains sorted key order in $O(\log n)$.
3. **Why prefer `PreparedStatement` over `Statement`?**  
   `PreparedStatement` prevents SQL injection via parameter binding (`?`), handles escaping automatically, and allows DB query-plan reuse.
4. **Difference between `Runnable` and `Callable`?**  
   `Runnable.run()` returns `void` and cannot throw checked exceptions; `Callable.call()` returns a value via `Future<T>` and can throw checked exceptions.
5. **What happens if `try-with-resources` throws an exception inside both `try` and `close()`?**  
   The primary exception from `try` is thrown, and the `close()` exception is attached as a suppressed exception (`getSuppressed()`), unlike classic `finally` which could mask the original error.

### Quick Revision Checklist
- [x] Trace `.java` → `javac` → `.class` → JVM ClassLoader → JIT execution
- [x] Apply OOP 4 Pillars (`Person`, `Student`, `Mentor`, `Eligible`, `Trackable`) with `static`, `final`, `super`, `this`
- [x] Distinguish `String`, `StringBuilder`, `StringBuffer`, and `.equals()` vs `==`
- [x] Handle checked/unchecked exceptions, custom exceptions (`ValidationException`), and `try-with-resources`
- [x] Read/write UTF-8 CSV files with `java.nio.file.Files` + `BufferedReader` / `BufferedWriter`
- [x] Use Generics (`Repository<T>`), Collections, `Comparator`, Lambdas, Java 8 Streams, and `Optional`
- [x] Run concurrent tasks with `ExecutorService`, `Callable<T>`, `Future<T>`, and `synchronized`
- [x] Explain the JDBC 7-step flow, `PreparedStatement` security, `commit`/`rollback` transactions, and DAO pattern
- [x] Map Core/Advanced Java foundations to Servlets/JSP, Hibernate/JPA, and Spring Boot REST APIs
