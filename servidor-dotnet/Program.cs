var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Servidor .NET funcionando 👽");

app.Run();
