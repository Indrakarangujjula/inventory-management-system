import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.Statement;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class DashboardServlet extends HttpServlet {

    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/html");

        PrintWriter out = response.getWriter();

        try {

            Connection con = DBConnection.getConnection();

            Statement st = con.createStatement();

            // Total Products
            ResultSet rs1 = st.executeQuery("SELECT COUNT(*) AS totalProducts FROM products");

            int totalProducts = 0;

            if (rs1.next()) {
                totalProducts = rs1.getInt("totalProducts");
            }

            // Total Stock
            ResultSet rs2 = st.executeQuery("SELECT SUM(quantity) AS totalStock FROM products");

            int totalStock = 0;

            if (rs2.next()) {
                totalStock = rs2.getInt("totalStock");
            }

            // Total Inventory Value
            ResultSet rs3 = st.executeQuery("SELECT SUM(quantity * price) AS totalValue FROM products");

            double totalValue = 0;

            if (rs3.next()) {
                totalValue = rs3.getDouble("totalValue");
            }

            // Low Stock Products
            ResultSet rs4 = st.executeQuery("SELECT * FROM products WHERE quantity < 5");

            // Dashboard UI
            out.println("<h1>Inventory Dashboard</h1>");

            out.println("<h3>Total Products: " + totalProducts + "</h3>");

            out.println("<h3>Total Stock: " + totalStock + "</h3>");

            out.println("<h3>Total Inventory Value: ₹" + totalValue + "</h3>");

            out.println("<h2>Low Stock Products</h2>");

            out.println("<table border='1' cellpadding='10'>");

            out.println("<tr>");
            out.println("<th>ID</th>");
            out.println("<th>Name</th>");
            out.println("<th>Quantity</th>");
            out.println("</tr>");

            while (rs4.next()) {

                out.println("<tr>");

                out.println("<td>" + rs4.getInt("id") + "</td>");
                out.println("<td>" + rs4.getString("name") + "</td>");
                out.println("<td>" + rs4.getInt("quantity") + "</td>");

                out.println("</tr>");
            }

            out.println("</table>");

            con.close();

        } catch (Exception e) {

            e.printStackTrace();

            out.println("Error loading dashboard");
        }
    }
}