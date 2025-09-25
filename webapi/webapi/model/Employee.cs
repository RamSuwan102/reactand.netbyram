using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class Employee
{
    //[Key]
    //[DatabaseGenerated(DatabaseGeneratedOption.Identity)] // auto increment
    public int id { get; set; }

    public string tittle { get; set; }
    public string description { get; set; }
    public bool iscompleted { get; set; }
    public DateTime duedate { get; set; }
}
