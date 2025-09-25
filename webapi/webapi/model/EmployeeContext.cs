using Microsoft.EntityFrameworkCore;

namespace webapi.model
{
    public class EmployeeContext:DbContext
    {
        public EmployeeContext(DbContextOptions<EmployeeContext> options):base(options)
        {
            
        }
        public DbSet<Employee>Employees { get; set; }
    }
}
