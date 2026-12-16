// public class Calculator {
//     public int add(int a, int b) {
//         return a + b;
//     }

//     public int subtract(int a, int b) {
//         return a - b;
//     }

//     public static int multiply(int a, int b) {
//         return a * b;
//     }

//     public static int divide(int a, int b) {
//         if (b == 0) {
//             throw new ArithmeticException("Division by zero is not allowed.");
//         }
//         return a / b;

//     }
    
//     public static void main(String[] args) {
        
//         //calling a static method without creating an object of the class

//         int result1 = Calculator.multiply(5, 3);
//         System.out.println("Multiplication Result: " + result1);

//         int result2 = Calculator.divide(10, 2);
//         System.out.println("Division Result: " + result2);

//         //calling a non-static method by creating an object of the class
        
//         Calculator calculator = new Calculator();
//         int result3 = calculator.add(7, 4);
//         System.out.println("Addition Result: " + result3);

//         int result4 = calculator.subtract(9, 5);
//         System.out.println("Subtraction Result: " + result4);

//     }
// }

public class Calculator {
    private int a;
    private int b;

    public Calculator(int a, int b) {
        this.a = a;
        this.b = b;
    }

    public int add() {
        return a + b;
    }

    public int subtract() {
        return a - b;
    }

    public int multiply() {
        return a * b;
    }

    public int divide() {
        if (b == 0) {
            throw new ArithmeticException("Division by zero is not allowed.");
        }
        return a / b;
    }

    public static void main(String[] args) {
        Calculator calculator = new Calculator(10, 2);

        System.out.println("Addition: " + calculator.add());
        System.out.println("Subtraction: " + calculator.subtract());
        System.out.println("Multiplication: " + calculator.multiply());
        System.out.println("Division: " + calculator.divide());
    }
}