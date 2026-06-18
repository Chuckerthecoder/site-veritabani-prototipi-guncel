using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using SitePrototipi.Api.Dtos;
using SitePrototipi.Api.Models;

namespace SitePrototipi.Api.Services;

public sealed class AuthService(IConfiguration configuration) : IAuthService
{
    public AuthResponse CreateToken(Customer customer)
    {
        var key = configuration["Jwt:Key"]
            ?? throw new InvalidOperationException("Jwt:Key is missing.");
        var issuer = configuration["Jwt:Issuer"];
        var audience = configuration["Jwt:Audience"];
        var expirationMinutes = configuration.GetValue("Jwt:ExpirationMinutes", 120);
        var expiresAt = DateTime.UtcNow.AddMinutes(expirationMinutes);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, customer.MusteriID.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, customer.Mail),
            new Claim(ClaimTypes.Email, customer.Mail),
            new Claim(ClaimTypes.NameIdentifier, customer.MusteriID.ToString()),
            new Claim(ClaimTypes.Name, $"{customer.Ad} {customer.Soyad}")
        };

        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key)),
            SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: expiresAt,
            signingCredentials: credentials);

        return new AuthResponse(
            new JwtSecurityTokenHandler().WriteToken(token),
            expiresAt,
            customer.MusteriID,
            customer.Ad,
            customer.Soyad,
            customer.Mail);
    }
}
