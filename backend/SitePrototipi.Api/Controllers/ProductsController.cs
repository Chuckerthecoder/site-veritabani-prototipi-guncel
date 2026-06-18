using Dapper;
using Microsoft.AspNetCore.Mvc;
using SitePrototipi.Api.Data;
using SitePrototipi.Api.Models;

namespace SitePrototipi.Api.Controllers;

[ApiController]
[Route("api/products")]
public sealed class ProductsController(IDbConnectionFactory connectionFactory) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetProducts(
        [FromQuery] int? categoryId,
        [FromQuery] string? search)
    {
        using var connection = connectionFactory.CreateConnection();

        var products = await connection.QueryAsync<Product>(
            """
            SELECT
                u.urunID AS UrunID,
                u.urunAdi AS UrunAdi,
                CAST(u.urunFiyat AS decimal(18,2)) AS UrunFiyat,
                u.urunStok AS UrunStok,
                u.kategoriID AS KategoriID,
                k.kategoriAdi AS KategoriAdi,
                u.saticiID AS SaticiID,
                s.saticiAdi AS SaticiAdi
            FROM urun u
            LEFT JOIN kategori k ON u.kategoriID = k.kategoriID
            LEFT JOIN satici s ON u.saticiID = s.saticiID
            WHERE (@CategoryId IS NULL OR u.kategoriID = @CategoryId)
              AND (@Search IS NULL OR u.urunAdi LIKE '%' + @Search + '%')
            ORDER BY u.urunAdi;
            """,
            new { CategoryId = categoryId, Search = search });

        return Ok(products);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Product>> GetProduct(int id)
    {
        using var connection = connectionFactory.CreateConnection();

        var product = await connection.QuerySingleOrDefaultAsync<Product>(
            """
            SELECT
                u.urunID AS UrunID,
                u.urunAdi AS UrunAdi,
                CAST(u.urunFiyat AS decimal(18,2)) AS UrunFiyat,
                u.urunStok AS UrunStok,
                u.kategoriID AS KategoriID,
                k.kategoriAdi AS KategoriAdi,
                u.saticiID AS SaticiID,
                s.saticiAdi AS SaticiAdi
            FROM urun u
            LEFT JOIN kategori k ON u.kategoriID = k.kategoriID
            LEFT JOIN satici s ON u.saticiID = s.saticiID
            WHERE u.urunID = @Id;
            """,
            new { Id = id });

        return product is null ? NotFound() : Ok(product);
    }
}
