<div align="center">

# ☕ Day 07–08 — Core & Advanced Java

**Full Stack Development Training 2026 • 15–16 December 2026**

![Java](https://img.shields.io/badge/Java-8%2B%20%2F%20JDK%2017-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![OOP](https://img.shields.io/badge/Core%20Java-OOP%20%26%20Exceptions-2563EB?style=for-the-badge)
![Streams](https://img.shields.io/badge/Collections-Generics%20%26%20Streams-7C3AED?style=for-the-badge)
![Concurrency](https://img.shields.io/badge/Concurrency-ExecutorService-0EA5E9?style=for-the-badge)
![JDBC](https://img.shields.io/badge/JDBC-DAO%20%26%20Transactions-059669?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

*From JVM bytecode and OOP fundamentals to Generics, Java 8 Streams, File I/O, Multithreading, JDBC DAO transactions, and the CampusTrack CLI capstone.*

[⬅️ Back to Training Home](../README.md) •
[📝 Study Notes](./notes.md) •
[💡 Examples](./examples) •
[🧪 Exercises](./exercises) •
[🚀 CampusTrack CLI](./mini-project)

</div>

---

## 📖 Overview

Day 07–08 consolidated **Core Java and Advanced Java** into a hands-on backend engineering module compatible with both **Java 8 (JRE 8)** and **JDK 17+**. Starting from JVM/JRE/JDK compilation internals and the 4 OOP pillars (`Person`, `Student`, `Mentor`, `Eligible`), the session progressed through type-safe Generics (`Repository<T>`), Collections (`ArrayList`, `HashSet`, `TreeSet`, `HashMap`, `LinkedHashMap`, `TreeMap`), Java 8 Lambda Expressions & Streams, Custom Checked Exceptions (`ValidationException`, `InvalidCgpaException`), NIO UTF-8 File I/O, `ExecutorService` + `Callable` concurrency, and a zero-dependency **JDBC + DAO Pattern & Transaction Lifecycle** simulation.

All concepts converge in the [**CampusTrack Java CLI**](./mini-project/CampusTrackApp.java) mini-project — an interactive placement & cohort tracker supporting full CRUD, Streams analytics, validation guards, and CSV export.

---

## 📂 Folder Structure

```text
Day-07-8-Core-and-Advanced-Java/
├── README.md                                  ← You are here (Architecture, run commands & index)
├── notes.md                                   ← Comprehensive Core & Advanced Java study/interview notes
├── examples/                                  ← Runnable Core & Advanced Java topic demonstrations
│   ├── HelloWorld.java                        ← JVM entry point, runtime version & OS check
│   ├── CoreJavaOOPDemo.java                   ← Abstract Person, Student/Mentor, Eligible interface & polymorphism
│   ├── CollectionsStreamsGenericsDemo.java    ← Repository<T>, HashSet/TreeSet/HashMap, Comparator & Streams
│   ├── ExceptionsAndFileIODemo.java           ← Custom checked InvalidCgpaException, try-with-resources & NIO CSV
│   └── MultithreadingDemo.java                ← Runnable, Callable/Future, FixedThreadPool & synchronized state
├── exercises/                                 ← Applied Advanced Java architecture exercise
│   └── JdbcDaoPatternDemo.java                ← Simulated Connection, PreparedStatement, ResultSet, DAO & commit/rollback
└── mini-project/                              ← Capstone: CampusTrack Java CLI
    ├── Trackable.java                         ← Contract for displayable, placement-ready, CSV-exportable records
    ├── ValidationException.java               ← Custom checked exception carrying fieldName & validation message
    ├── StudentRecord.java                     ← Encapsulated Student domain entity implementing Trackable
    ├── StudentService.java                    ← LinkedHashMap registry, Streams analytics & NIO CSV export/read-back
    └── CampusTrackApp.java                    ← Interactive CLI menu (0–7) & automated --demo showcase
```

---

## 🏗️ Architecture & Concept Flow (`CampusTrackApp` & Day 07–08 Modules)

```mermaid
flowchart TB
    APP["CampusTrackApp.java<br/>CLI Menu & --demo Runner"] --> SVC["StudentService.java<br/>LinkedHashMap Registry & Streams"]
    APP --> EX["ValidationException.java<br/>Checked Domain Guards"]
    SVC --> REC["StudentRecord.java<br/>Encapsulation + CSV"]
    REC -.->|implements| TRK["Trackable.java<br/>OOP Interface Contract"]

    subgraph CORE ["Core Java Foundations (examples/)"]
        OOP["CoreJavaOOPDemo.java<br/>Abstraction, Inheritance & Polymorphism"]
        FIO["ExceptionsAndFileIODemo.java<br/>try-with-resources & java.nio.file"]
    end

    subgraph ADV ["Advanced Java & Persistence (examples/ & exercises/)"]
        STR["CollectionsStreamsGenericsDemo.java<br/>Generics, Comparator & Collectors"]
        THR["MultithreadingDemo.java<br/>ExecutorService, Future & synchronized"]
        JDBC["JdbcDaoPatternDemo.java<br/>PreparedStatement, DAO & commit/rollback"]
    end

    OOP -.-> REC
    STR -.-> SVC
    FIO -.-> SVC
    SVC -.->|Evolves to SQL DB| JDBC
```

---

## 💻 Runnable Programs & Exact Commands

All 11 `.java` files compile cleanly with **`javac --release 8`** (producing Java 8 bytecode compatible with both **JRE 8** and **JDK 17+**). Compiling into a temporary output directory keeps the repository clean of `.class` build artifacts.

### 1. Core & Advanced Java Examples (`examples/`)

| File | Key Concepts Demonstrated | Compile & Run (`PowerShell`, JRE 8 & JDK 17 Compatible) |
|---|---|---|
| [`HelloWorld.java`](./examples/HelloWorld.java) | JVM entry point, `java.version` & `os.name` properties | `javac --release 8 -d "$env:TEMP\day07-out" Day-07-8-Core-and-Advanced-Java/examples/HelloWorld.java; java -cp "$env:TEMP\day07-out" HelloWorld` |
| [`CoreJavaOOPDemo.java`](./examples/CoreJavaOOPDemo.java) | Abstract `Person`, `Student` & `Mentor`, `Eligible` interface, encapsulation, `static`/`final` & runtime polymorphism | `javac --release 8 -d "$env:TEMP\day07-out" Day-07-8-Core-and-Advanced-Java/examples/CoreJavaOOPDemo.java; java -cp "$env:TEMP\day07-out" CoreJavaOOPDemo` |
| [`CollectionsStreamsGenericsDemo.java`](./examples/CollectionsStreamsGenericsDemo.java) | Generic `Repository<T>`, `HashSet`/`TreeSet`/`HashMap`, `Comparator` chaining & Streams `groupingBy` | `javac --release 8 -d "$env:TEMP\day07-out" Day-07-8-Core-and-Advanced-Java/examples/CollectionsStreamsGenericsDemo.java; java -cp "$env:TEMP\day07-out" CollectionsStreamsGenericsDemo` |
| [`ExceptionsAndFileIODemo.java`](./examples/ExceptionsAndFileIODemo.java) | Custom checked `InvalidCgpaException`, unchecked vs checked handling, `try-with-resources` & UTF-8 NIO CSV | `javac --release 8 -d "$env:TEMP\day07-out" Day-07-8-Core-and-Advanced-Java/examples/ExceptionsAndFileIODemo.java; java -cp "$env:TEMP\day07-out" ExceptionsAndFileIODemo` |
| [`MultithreadingDemo.java`](./examples/MultithreadingDemo.java) | `Thread`, `Runnable`, `Executors.newFixedThreadPool(3)`, `Callable<Double>`, `Future`, `synchronized` accumulator & `awaitTermination` | `javac --release 8 -d "$env:TEMP\day07-out" Day-07-8-Core-and-Advanced-Java/examples/MultithreadingDemo.java; java -cp "$env:TEMP\day07-out" MultithreadingDemo` |

### 2. Advanced Java Exercise (`exercises/`)

| File | Key Concepts Demonstrated | Compile & Run (`PowerShell`, Zero External JARs) |
|---|---|---|
| [`JdbcDaoPatternDemo.java`](./exercises/JdbcDaoPatternDemo.java) | Zero-dependency JDBC simulation: `AutoCloseable` connection, `PreparedStatement` (`?` SQL-injection protection), `ResultSet` traversal, `StudentDao`/`JdbcStudentDao` CRUD & `setAutoCommit(false)` `commit()`/`rollback()` | `javac --release 8 -d "$env:TEMP\day07-out" Day-07-8-Core-and-Advanced-Java/exercises/JdbcDaoPatternDemo.java; java -cp "$env:TEMP\day07-out" JdbcDaoPatternDemo` |

### 3. Capstone Mini-Project — CampusTrack Java CLI (`mini-project/`)

| File | Role in CampusTrack Architecture |
|---|---|
| [`Trackable.java`](./mini-project/Trackable.java) | Interface defining `getId()`, `getDisplayLabel()`, `isPlacementReady()`, and `toCsvRow()` |
| [`ValidationException.java`](./mini-project/ValidationException.java) | Custom checked exception tracking `fieldName` and validation message |
| [`StudentRecord.java`](./mini-project/StudentRecord.java) | Encapsulated domain model with CGPA/year/status validation and RFC-style CSV escaping |
| [`StudentService.java`](./mini-project/StudentService.java) | `LinkedHashMap` CRUD registry, `Optional` lookups, Streams analytics (`groupingBy`, `averagingDouble`, `counting`), and `Files.newBufferedWriter` CSV export |
| [`CampusTrackApp.java`](./mini-project/CampusTrackApp.java) | CLI entry point supporting both automated `--demo` showcase and interactive menu (`0–7`) |

#### Compile & Run CampusTrack CLI

```powershell
# 1. Compile all 5 mini-project files with Java 8 bytecode compatibility
javac --release 8 -d "$env:TEMP\campustrack-out" Day-07-8-Core-and-Advanced-Java/mini-project/*.java

# 2. Run the automated non-interactive showcase (CRUD, Streams, ValidationException, CSV export)
java -cp "$env:TEMP\campustrack-out" CampusTrackApp --demo

# 3. Or launch the interactive CLI menu (options 0–7)
java -cp "$env:TEMP\campustrack-out" CampusTrackApp
```

> **JRE 8 / JDK 17 Note:** If compiling on JDK 8 itself (where `--release` was not yet introduced), omit `--release 8` and run `javac -d "$env:TEMP\campustrack-out" ...`. Bytecode produced with `javac --release 8` on JDK 17 runs identically on both JRE 8 and JDK 17.

---

## ✅ Day 07–08 Checklist

- [x] Understood JVM / JRE / JDK architecture and `javac` `.java` → `.class` bytecode execution flow
- [x] Applied all 4 OOP Pillars (Encapsulation, Inheritance, Compile-Time & Runtime Polymorphism, Abstraction) plus `static`, `final`, `super`, `this`, and `String` vs `StringBuilder`/`StringBuffer`
- [x] Implemented checked & unchecked exception handling, `try-with-resources`, custom exceptions (`InvalidCgpaException`, `ValidationException`), and UTF-8 `java.nio.file` CSV I/O
- [x] Built type-safe `Repository<T>` generics, `HashSet`/`TreeSet`/`HashMap`/`TreeMap` collections, `Comparator` pipelines, Java 8 Streams (`filter`, `map`, `groupingBy`), and `Optional` lookups
- [x] Executed concurrent tasks via `Runnable`, `Callable<T>`/`Future<T>`, `ExecutorService`, and `synchronized` shared state
- [x] Modeled the 7-step JDBC workflow, `PreparedStatement` SQL-injection protection, DAO CRUD separation, and `commit()`/`rollback()` transactions
- [x] Built and verified **CampusTrack Java CLI** (`--demo` and interactive modes) across JRE 8 and JDK 17
- [x] Documented Day 07–08 showcase (`README.md`) and comprehensive interview/study notes (`notes.md`)

---

<div align="center">

⬅️ [Day 06 — React JS](../Day-06-React-JS/README.md) • [Repository Home](../README.md) • 📝 [Day 07–08 Notes](./notes.md)

</div>
