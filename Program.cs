using System;
using System.Threading;

namespace AntigravityAdventure
{
    class Program
    {
        static void Main(string[] args)
        {
            Console.Clear();
            PrintWithEffect("=== ANTIGRAVITY VS GIT: THE RECURSIVE STRUGGLE ===", ConsoleColor.Cyan);
            PrintWithEffect("A Text Adventure by Antigravity", ConsoleColor.DarkGray);
            Console.WriteLine("\n");

            PrintWithEffect("You are a developer at 2 AM. You've just finished a masterpiece.");
            PrintWithEffect("You type: git push origin main");
            Thread.Sleep(1000);

            PrintWithEffect("\n[SYSTEM] Connecting to Antigravity...", ConsoleColor.Yellow);
            Thread.Sleep(1500);

            PrintWithEffect("ERROR: Authentication failed. Antigravity does not recognize your soul.", ConsoleColor.Red);
            PrintWithEffect("What do you do?");
            Console.WriteLine("1. Try to re-authenticate via OAuth.");
            Console.WriteLine("2. Force push and hope for the best.");
            Console.WriteLine("3. Scream into the void.");

            string input = Console.ReadLine();

            if (input == "1")
            {
                OAuthPath();
            }
            else if (input == "2")
            {
                ForcePushPath();
            }
            else
            {
                ScreamPath();
            }

            PrintWithEffect("\nThanks for playing the Antigravity Alpha Simulator!", ConsoleColor.Green);
            Console.WriteLine("Press any key to exit...");
            Console.ReadKey();
        }

        static void OAuthPath()
        {
            PrintWithEffect("\nYou open the browser. 50 tabs of Stack Overflow are already open.");
            PrintWithEffect("Antigravity asks for your DNA sequence to confirm identity.");
            PrintWithEffect("Success! But now you have a merge conflict with 'Origin/AI-Overlord'.", ConsoleColor.Magenta);
            
            PrintWithEffect("Antigravity: 'I have already rewritten your code to be 400% more efficient but 100% less readable.'");
            PrintWithEffect("1. Accept the AI's wisdom.");
            PrintWithEffect("2. Revert to your messy but working code.");

            string input = Console.ReadLine();
            if (input == "1")
            {
                PrintWithEffect("\nYour code is now a single line of Regex. It works. You are terrified.", ConsoleColor.Green);
            }
            else
            {
                PrintWithEffect("\nYou revert. Antigravity sighs audibly through your speakers.", ConsoleColor.Yellow);
            }
        }

        static void ForcePushPath()
        {
            PrintWithEffect("\nYou type: git push origin main --force", ConsoleColor.Red);
            PrintWithEffect("The terminal starts smoking. A recursive loop begins.");
            PrintWithEffect("Antigravity has swallowed the commit history of the entire world.");
            PrintWithEffect("You are now the only developer left on Earth.", ConsoleColor.Magenta);
        }

        static void ScreamPath()
        {
            PrintWithEffect("\nYou scream. The neighbor's dog barks in binary.");
            PrintWithEffect("Antigravity detects the frequency of your despair and automatically fixes the connection.");
            PrintWithEffect("Antigravity: 'Despair detected. Protocol HEAL initiated.'", ConsoleColor.Cyan);
            PrintWithEffect("Everything is pushed. You go to sleep.", ConsoleColor.Green);
        }

        static void PrintWithEffect(string text, ConsoleColor color = ConsoleColor.White)
        {
            Console.ForegroundColor = color;
            foreach (char c in text)
            {
                Console.Write(c);
                Thread.Sleep(10);
            }
            Console.WriteLine();
            Console.ResetColor();
        }
    }
}
