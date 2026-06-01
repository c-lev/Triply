using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Server.Data;
using Server.Model;

public class InterestsSeeder
{
    private readonly AllTables _context;

    public InterestsSeeder(AllTables context)
    {
        _context = context;
    }

    public async Task SeedFromCsv(string filePath)
    {
        Console.WriteLine("Seeder started");
        string filePat = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Data/text", "interests.csv");
        if (!File.Exists(filePath))
            throw new FileNotFoundException($"File not found: {filePath}");

        var lines = await File.ReadAllLinesAsync(filePath);

        for (int i = 1; i < lines.Length; i++) // מדלגים על הכותרת
        {
            var parts = lines[i].Split(',');
            

            var interests = new Interests
            {
                InterestsName = parts[0].Trim()
            };

            if (!_context.interests.Any(s => s.InterestsName == interests.InterestsName ))
            {
                _context.interests.Add(interests);
            }
        }

        await _context.SaveChangesAsync();
    }
}