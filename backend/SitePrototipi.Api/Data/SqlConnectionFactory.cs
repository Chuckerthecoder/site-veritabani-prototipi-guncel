using System.Data;
using Microsoft.Data.SqlClient;

namespace SitePrototipi.Api.Data;

public sealed class SqlConnectionFactory(IConfiguration configuration) : IDbConnectionFactory
{
    public IDbConnection CreateConnection()
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("DefaultConnection is missing.");

        return new SqlConnection(connectionString);
    }
}
