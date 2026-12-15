import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

/**
 * Day 07 - Core & Advanced Java
 * Example 4: MultithreadingDemo.java
 *
 * Demonstrates:
 * - Runnable tasks executed via Thread and ExecutorService
 * - Callable<T> + Future<T> for concurrent computations that return values
 * - synchronized thread-safe shared accumulator preventing race conditions
 * - Graceful ExecutorService shutdown with awaitTermination
 */
public class MultithreadingDemo {

    /**
     * Thread-safe shared accumulator protected by synchronized methods.
     */
    static class ThreadSafeScoreAccumulator {
        private int processedCount = 0;
        private double totalScore = 0.0;

        public synchronized void recordScore(double score) {
            processedCount++;
            totalScore += score;
        }

        public synchronized int getProcessedCount() {
            return processedCount;
        }

        public synchronized double getAverageScore() {
            return processedCount == 0 ? 0.0 : totalScore / processedCount;
        }
    }

    /**
     * Runnable task simulating a lightweight log/notification job.
     */
    static class AuditLogTask implements Runnable {
        private final String batchName;

        public AuditLogTask(String batchName) {
            this.batchName = batchName;
        }

        @Override
        public void run() {
            System.out.printf("[Runnable | %s] Auditing batch: %s%n",
                    Thread.currentThread().getName(), batchName);
        }
    }

    /**
     * Callable task computing a batch score sum while updating a synchronized accumulator.
     */
    static class BatchGradingTask implements Callable<Double> {
        private final String batchName;
        private final double[] scores;
        private final ThreadSafeScoreAccumulator accumulator;

        public BatchGradingTask(String batchName, double[] scores, ThreadSafeScoreAccumulator accumulator) {
            this.batchName = batchName;
            this.scores = scores;
            this.accumulator = accumulator;
        }

        @Override
        public Double call() throws Exception {
            double batchSum = 0.0;
            for (double score : scores) {
                // Simulate brief processing time
                Thread.sleep(15);
                batchSum += score;
                accumulator.recordScore(score);
            }
            System.out.printf("[Callable | %s] Finished %s (%d scores, avg=%.2f)%n",
                    Thread.currentThread().getName(), batchName, scores.length, batchSum / scores.length);
            return batchSum;
        }
    }

    public static void main(String[] args) {
        System.out.println("=== Multithreading, ExecutorService & Synchronization Demo ===");

        // 1. Direct Thread with Runnable
        Thread starterThread = new Thread(new AuditLogTask("Pre-Flight-Check"), "audit-thread-1");
        starterThread.start();
        try {
            starterThread.join();
        } catch (InterruptedException ex) {
            Thread.currentThread().interrupt();
        }

        // 2. Fixed thread pool with Callable + Future + synchronized accumulator
        ThreadSafeScoreAccumulator accumulator = new ThreadSafeScoreAccumulator();
        ExecutorService pool = Executors.newFixedThreadPool(3);

        List<Future<Double>> futures = new ArrayList<Future<Double>>();
        futures.add(pool.submit(new BatchGradingTask("Batch-CSE", new double[]{88.0, 92.5, 79.0, 95.0}, accumulator)));
        futures.add(pool.submit(new BatchGradingTask("Batch-IT", new double[]{84.0, 91.0, 86.5, 90.0}, accumulator)));
        futures.add(pool.submit(new BatchGradingTask("Batch-ECE", new double[]{76.5, 82.0, 89.0, 80.5}, accumulator)));

        // Also submit a Runnable to the pool
        pool.execute(new AuditLogTask("Pool-Health-Check"));

        double grandTotal = 0.0;
        for (Future<Double> future : futures) {
            try {
                grandTotal += future.get();
            } catch (InterruptedException ex) {
                Thread.currentThread().interrupt();
                System.err.println("Task interrupted: " + ex.getMessage());
            } catch (ExecutionException ex) {
                System.err.println("Task execution error: " + ex.getCause().getMessage());
            }
        }

        pool.shutdown();
        try {
            if (!pool.awaitTermination(5, TimeUnit.SECONDS)) {
                pool.shutdownNow();
            }
        } catch (InterruptedException ex) {
            pool.shutdownNow();
            Thread.currentThread().interrupt();
        }

        System.out.println("\n--- Aggregated Synchronized Summary ---");
        System.out.println("Total Scores Recorded : " + accumulator.getProcessedCount());
        System.out.printf("Grand Total (Futures) : %.2f%n", grandTotal);
        System.out.printf("Overall Average Score : %.2f%n", accumulator.getAverageScore());
    }
}
