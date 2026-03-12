namespace CodeGuard.API.Models
{
    public enum Role
    {
        Admin,
        Developer,
        Tester
    }

    public enum Priority
    {
        Low,
        Medium,
        High,
        Critical
    }

    public enum Status
    {
        Open,
        InProgress,
        Testing,
        Closed
    }
}
