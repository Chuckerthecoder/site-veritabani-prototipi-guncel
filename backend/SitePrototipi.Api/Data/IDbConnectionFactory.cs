using System.Data;

namespace SitePrototipi.Api.Data;

public interface IDbConnectionFactory
{
    IDbConnection CreateConnection();
}
