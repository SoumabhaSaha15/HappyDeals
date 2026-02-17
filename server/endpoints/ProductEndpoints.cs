namespace server.endpoints;

public class ProductEndpoints : ICarterModule
{
  static readonly int[] ints = [1, 2, 3];
  public void AddRoutes(IEndpointRouteBuilder app)
  {
    app.MapGet("/product", () =>
    {
      return ints;
    }).WithName("GetProduct");
  }
}
