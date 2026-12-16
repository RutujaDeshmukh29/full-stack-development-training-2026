class Employee {
    int id;
    String name;
    double salary;

    void displayEmployee() {
        System.out.println("ID: " + id);
        System.out.println("Name: " + name);
        System.out.println("Salary: " + salary);
    }
}

class Developer extends Employee {
    String programmingLanguage;

    void displayDeveloper() {
        displayEmployee();
        System.out.println("Language: " + programmingLanguage);
    }
}

public class Main {
    public static void main(String[] args) {
        Developer d = new Developer();

        d.id = 101;
        d.name = "Rutuja";
        d.salary = 35000;
        d.programmingLanguage = "Java";

        d.displayDeveloper();
    }
}