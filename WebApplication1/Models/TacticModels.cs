using System.Text.Json.Serialization;

namespace WebApplication1.Models;

public class Tactic
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N")[..10];
    public string Title { get; set; } = "未命名戰術";
    public string MapId { get; set; } = "mirage";
    public string Side { get; set; } = "T"; // T or CT
    public string RoundType { get; set; } = "Full Buy"; // Full Buy, Pistol, Force Buy, Eco, Anti-Eco
    public string Site { get; set; } = "A"; // A, B, Mid, Split, Default
    public List<string> Tags { get; set; } = new();
    public string Notes { get; set; } = string.Empty;
    public List<RosterSlot> Roster { get; set; } = new();
    public List<TacticPhase> Phases { get; set; } = new();
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class RosterSlot
{
    public int Slot { get; set; } // 1..5
    public string Color { get; set; } = "#facc15"; // Yellow, Purple, Green, Blue, Orange
    public string Name { get; set; } = string.Empty;
    public string Role { get; set; } = "Rifler"; // IGL, Entry, AWPer, Support, Lurker
    public string Weapon { get; set; } = "AK-47";
    public string Task { get; set; } = string.Empty;
}

public class TacticPhase
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N")[..8];
    public string Name { get; set; } = "預設控圖";
    public string Clock { get; set; } = "1:45";
    public string Description { get; set; } = string.Empty;
    public List<PlayerToken> Players { get; set; } = new();
    public List<UtilityItem> Utilities { get; set; } = new();
    public List<DrawingStroke> Drawings { get; set; } = new();
}

public class PlayerToken
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N")[..8];
    public string Side { get; set; } = "T"; // T or CT
    public int Slot { get; set; } = 1; // 1..5
    public string Color { get; set; } = "#facc15";
    public string Label { get; set; } = "1";
    public double X { get; set; } // normalized 0..1000
    public double Y { get; set; } // normalized 0..1000
    public double Angle { get; set; } = -45; // degrees
    public bool ShowFov { get; set; } = true;
    public List<CanvasPoint>? Waypoints { get; set; }
}

public class UtilityItem
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N")[..8];
    public string Type { get; set; } = "smoke"; // smoke, flash, molotov, he, c4
    public double FromX { get; set; }
    public double FromY { get; set; }
    public double ToX { get; set; }
    public double ToY { get; set; }
    public string Color { get; set; } = "#facc15";
    public string Label { get; set; } = string.Empty;
    public bool HasTrajectory { get; set; } = true;
}

public class DrawingStroke
{
    public string Id { get; set; } = Guid.NewGuid().ToString("N")[..8];
    public string Type { get; set; } = "arrow"; // arrow, line, dashed, pen, rect, text
    public string Color { get; set; } = "#f59e0b";
    public double Width { get; set; } = 3.5;
    public List<CanvasPoint> Points { get; set; } = new();
    public string Text { get; set; } = string.Empty;
}

public class CanvasPoint
{
    public double X { get; set; }
    public double Y { get; set; }
}

