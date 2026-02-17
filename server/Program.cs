using Carter;
using Utils;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCarter();
builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
var app = builder.Build();
if (app.Environment.IsDevelopment())    // Configure the HTTP request pipeline.
{
    app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseHttpsRedirection();
app.MapCarter();
app.Run();
