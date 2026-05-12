import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class UpdateProductServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        response.setContentType("text/plain");

        PrintWriter out = response.getWriter();

        try {

            int id =
                Integer.parseInt(
                    request.getParameter("id"));

            String name =
                request.getParameter("name");

            int quantity =
                Integer.parseInt(
                    request.getParameter("quantity"));

            double price =
                Double.parseDouble(
                    request.getParameter("price"));



            Connection con =
                DBConnection.getConnection();



            String query =
                "UPDATE products SET name=?, quantity=?, price=? WHERE id=?";



            PreparedStatement ps =
                con.prepareStatement(query);



            ps.setString(1, name);
            ps.setInt(2, quantity);
            ps.setDouble(3, price);
            ps.setInt(4, id);



            int rows = ps.executeUpdate();



            if (rows > 0) {

                out.print("success");

            } else {

                out.print("failed");
            }



            ps.close();
            con.close();

        } catch (Exception e) {

            e.printStackTrace();

            out.print("error");
        }
    }
}