using SitePrototipi.Api.Dtos;
using SitePrototipi.Api.Models;

namespace SitePrototipi.Api.Services;

public interface IAuthService
{
    AuthResponse CreateToken(Customer customer);
}
