import java.sql.Connection;
import java.sql.DriverManager;

public class DBTest {
    public static void main(String[] args) {
        try {
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/nss_db",
                "root",
                "SQL@Developer26"
            );

            if (con != null) {
                System.out.println("✅ Database Connected Successfully!");
            }

            con.close();

        } catch (Exception e) {
            System.out.println("❌ Connection Failed!");
            e.printStackTrace();
        }
    }
}