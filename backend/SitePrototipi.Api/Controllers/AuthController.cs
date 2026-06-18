using Dapper;
using Microsoft.AspNetCore.Mvc;
using SitePrototipi.Api.Data;
using SitePrototipi.Api.Dtos;
using SitePrototipi.Api.Models;
using SitePrototipi.Api.Services;

namespace SitePrototipi.Api.Controllers;

[ApiController]
[Route("api/auth")]
public sealed class AuthController(
    IDbConnectionFactory connectionFactory,
    IAuthService authService) : ControllerBase
{
    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterCustomerRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Mail) || string.IsNullOrWhiteSpace(request.Password))
        {
            return BadRequest("Mail ve sifre zorunludur.");
        }

        using var connection = connectionFactory.CreateConnection();

        var existingCustomerId = await connection.ExecuteScalarAsync<int?>(
            "SELECT musteriID FROM musteri WHERE mail = @Mail",
            new { request.Mail });

        if (existingCustomerId is not null)
        {
            return Conflict("Bu mail adresi zaten kayitli.");
        }

        var passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

        var customerId = await connection.ExecuteScalarAsync<int>(
            """
            INSERT INTO musteri (ad, soyad, mail, sifreHash, sehir, kayitTarihi)
            OUTPUT INSERTED.musteriID
            VALUES (@Ad, @Soyad, @Mail, @SifreHash, @Sehir, GETDATE());
            """,
            new
            {
                request.Ad,
                request.Soyad,
                request.Mail,
                SifreHash = passwordHash,
                request.Sehir
            });

        var customer = new Customer
        {
            MusteriID = customerId,
            Ad = request.Ad,
            Soyad = request.Soyad,
            Mail = request.Mail,
            SifreHash = passwordHash,
            Sehir = request.Sehir,
            KayitTarihi = DateTime.UtcNow
        };

        return CreatedAtAction(nameof(Login), authService.CreateToken(customer));
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
    {
        using var connection = connectionFactory.CreateConnection();

        var customer = await connection.QuerySingleOrDefaultAsync<Customer>(
            """
            SELECT
                musteriID AS MusteriID,
                ad AS Ad,
                soyad AS Soyad,
                mail AS Mail,
                sifreHash AS SifreHash,
                sehir AS Sehir,
                kayitTarihi AS KayitTarihi
            FROM musteri
            WHERE mail = @Mail;
            """,
            new { request.Mail });

        if (customer?.SifreHash is null ||
            !BCrypt.Net.BCrypt.Verify(request.Password, customer.SifreHash))
        {
            return Unauthorized("Mail veya sifre hatali.");
        }

        return Ok(authService.CreateToken(customer));
    }
}
