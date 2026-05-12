import java.sql.Connection;
import java.sql.PreparedStatement;
import java.util.Scanner;

public class AddProduct {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        try {
            Connection con = DBConnection.getConnection();

            System.out.print("Enter product name: ");
            String name = sc.nextLine();

            System.out.print("Enter quantity: ");
            int quantity = Integer.parseInt(sc.nextLine());

            System.out.print("Enter price: ");
            double price = Double.parseDouble(sc.nextLine());

            String query = "INSERT INTO products (name, quantity, price) VALUES (?, ?, ?)";
            PreparedStatement ps = con.prepareStatement(query);

            ps.setString(1, name);
            ps.setInt(2, quantity);
            ps.setDouble(3, price);

            ps.executeUpdate();

            System.out.println("Product added successfully!");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}