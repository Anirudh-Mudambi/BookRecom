import pandas as pd
import random
import uuid

# Indian books dataset to add
indian_books = [
    {
        "Title": "The God of Small Things",
        "Author_Name": "Arundhati Roy",
        "Genre": "Fiction",
        "Sub_Genre": "Literary Fiction",
        "Publication_Year": 1997,
        "Publisher": "IndiaInk",
        "Language": "English",
        "Book_Description": "A story about the childhood experiences of fraternal twins whose lives are destroyed by the 'Love Laws' that lay down who should be loved, and how.",
        "Keywords": "twins, family, tragedy, kerala, love, social class"
    },
    {
        "Title": "Midnight's Children",
        "Author_Name": "Salman Rushdie",
        "Genre": "Fiction",
        "Sub_Genre": "Magical Realism",
        "Publication_Year": 1981,
        "Publisher": "Jonathan Cape",
        "Language": "English",
        "Book_Description": "Deals with India's transition from British colonialism to independence and the partition of India.",
        "Keywords": "independence, india, magical realism, history, partition"
    },
    {
        "Title": "A Fine Balance",
        "Author_Name": "Rohinton Mistry",
        "Genre": "Fiction",
        "Sub_Genre": "Historical Fiction",
        "Publication_Year": 1995,
        "Publisher": "McClelland and Stewart",
        "Language": "English",
        "Book_Description": "Set in India, initially in 1975 and later in 1984, during the turmoil of The Emergency.",
        "Keywords": "emergency, corruption, struggle, friendship, india, bombay"
    },
    {
        "Title": "The White Tiger",
        "Author_Name": "Aravind Adiga",
        "Genre": "Fiction",
        "Sub_Genre": "Dark Comedy",
        "Publication_Year": 2008,
        "Publisher": "Free Press",
        "Language": "English",
        "Book_Description": "Provides a darkly humorous perspective of India's class struggle in a globalized world.",
        "Keywords": "class struggle, murder, entrepreneur, corruption, modern india"
    },
    {
        "Title": "A Suitable Boy",
        "Author_Name": "Vikram Seth",
        "Genre": "Fiction",
        "Sub_Genre": "Romance",
        "Publication_Year": 1993,
        "Publisher": "HarperCollins",
        "Language": "English",
        "Book_Description": "The story of four families over a period of 18 months, centered on a mother's efforts to find a suitable husband for her daughter.",
        "Keywords": "marriage, family, post-independence, society, religion"
    },
    {
        "Title": "The Guide",
        "Author_Name": "R. K. Narayan",
        "Genre": "Fiction",
        "Sub_Genre": "Philosophical",
        "Publication_Year": 1958,
        "Publisher": "Viking Press",
        "Language": "English",
        "Book_Description": "Follows the transformation of Raju, from a tour guide to a spiritual guide.",
        "Keywords": "spiritual, transformation, malgudi, swami, fasting"
    },
    {
        "Title": "Train to Pakistan",
        "Author_Name": "Khushwant Singh",
        "Genre": "Fiction",
        "Sub_Genre": "Historical Fiction",
        "Publication_Year": 1956,
        "Publisher": "Chatto & Windus",
        "Language": "English",
        "Book_Description": "Recounts the partition of India in August 1947, through the perspective of Mano Majra, a fictional border village.",
        "Keywords": "partition, violence, religion, humanity, border"
    },
    {
        "Title": "The Palace of Illusions",
        "Author_Name": "Chitra Banerjee Divakaruni",
        "Genre": "Mythology",
        "Sub_Genre": "Retelling",
        "Publication_Year": 2008,
        "Publisher": "Doubleday",
        "Language": "English",
        "Book_Description": "A rendition of the Hindu epic Mahabharata as told from Draupadi's viewpoint.",
        "Keywords": "mahabharata, draupadi, epic, war, destiny, women"
    },
    {
        "Title": "Interpreter of Maladies",
        "Author_Name": "Jhumpa Lahiri",
        "Genre": "Fiction",
        "Sub_Genre": "Short Stories",
        "Publication_Year": 1999,
        "Publisher": "Houghton Mifflin",
        "Language": "English",
        "Book_Description": "A collection of nine short stories about Indians and Indian Americans caught between roots and the new world.",
        "Keywords": "diaspora, immigrant, identity, relationships, culture"
    },
    {
        "Title": "The Namesake",
        "Author_Name": "Jhumpa Lahiri",
        "Genre": "Fiction",
        "Sub_Genre": "Drama",
        "Publication_Year": 2003,
        "Publisher": "Houghton Mifflin",
        "Language": "English",
        "Book_Description": "Explores the immigrant experience, the clash of cultures, and the conflicts of assimilation.",
        "Keywords": "immigrant, identity, name, family, generations"
    },
    {
        "Title": "Malgudi Days",
        "Author_Name": "R. K. Narayan",
        "Genre": "Fiction",
        "Sub_Genre": "Short Stories",
        "Publication_Year": 1943,
        "Publisher": "Indian Thought Publications",
        "Language": "English",
        "Book_Description": "A collection of short stories set in the fictional town of Malgudi, capturing the essence of Indian life.",
        "Keywords": "malgudi, small town, daily life, humor, character study"
    },
    {
        "Title": "The Immortals of Meluha",
        "Author_Name": "Amish Tripathi",
        "Genre": "Mythology",
        "Sub_Genre": "Fantasy",
        "Publication_Year": 2010,
        "Publisher": "Westland Press",
        "Language": "English",
        "Book_Description": "The story of a man who is drawn to his destiny to become a Mahadev, the savior of the Meluhan empire.",
        "Keywords": "shiva, mythology, fantasy, war, meluha"
    },
    {
        "Title": "Sacred Games",
        "Author_Name": "Vikram Chandra",
        "Genre": "Thriller",
        "Sub_Genre": "Crime",
        "Publication_Year": 2006,
        "Publisher": "HarperCollins",
        "Language": "English",
        "Book_Description": "A massive epic about a Mumbai police officer and his pursuit of a powerful underworld boss.",
        "Keywords": "crime, mumbai, mafia, police, corruption, thriller"
    },
    {
        "Title": "Five Point Someone",
        "Author_Name": "Chetan Bhagat",
        "Genre": "Fiction",
        "Sub_Genre": "Coming-of-age",
        "Publication_Year": 2004,
        "Publisher": "Rupa & Co",
        "Language": "English",
        "Book_Description": "About three friends in IIT who struggle to cope with the grading system.",
        "Keywords": "college, engineering, friendship, pressure, youth"
    },
    {
        "Title": "The Shadow Lines",
        "Author_Name": "Amitav Ghosh",
        "Genre": "Fiction",
        "Sub_Genre": "Historical Fiction",
        "Publication_Year": 1988,
        "Publisher": "Ravi Dayal Publishers",
        "Language": "English",
        "Book_Description": "A narrative that weaves together memories and historical events across India, Bangladesh, and England.",
        "Keywords": "memory, borders, partition, nationalism, identity"
    }
]

def main():
    file_path = 'library_book_dataset_1000.csv'
    
    print(f"Loading existing dataset: {file_path}")
    df = pd.read_csv(file_path)
    
    # Extract the numeric part of the Book_ID to find the max
    def get_id_num(book_id):
        try:
            return int(str(book_id).replace('B', ''))
        except:
            return 0
            
    max_id = max([get_id_num(id) for id in df['Book_ID']]) if not df.empty else 1000
    
    new_rows = []
    
    for idx, book in enumerate(indian_books):
        new_id = f"B{max_id + idx + 1:04d}"
        
        row = {
            "Book_ID": new_id,
            "Title": book["Title"],
            "Author_Name": book["Author_Name"],
            "Genre": book["Genre"],
            "Sub_Genre": book["Sub_Genre"],
            "Publication_Year": book["Publication_Year"],
            "Publisher": book["Publisher"],
            "Language": book["Language"],
            "ISBN": str(random.randint(1000000000000, 9999999999999)),
            "Average_Rating": round(random.uniform(4.0, 4.9), 1),
            "Number_of_Ratings": random.randint(1000, 50000),
            "Number_of_Pages": random.randint(200, 800),
            "Availability_Status": random.choice(["Available", "Reserved", "Checked Out"]),
            "Popularity_Score": random.randint(70, 100),
            "Recommended_Age_Group": "Adult" if book["Genre"] in ["Thriller", "Crime"] else "All Ages",
            "Book_Description": book["Book_Description"],
            "Keywords": book["Keywords"]
        }
        new_rows.append(row)
        
    new_df = pd.DataFrame(new_rows)
    
    # Append to existing
    combined_df = pd.concat([df, new_df], ignore_index=True)
    
    print(f"Adding {len(new_rows)} new Indian books.")
    combined_df.to_csv(file_path, index=False)
    print("Dataset updated successfully!")

if __name__ == "__main__":
    main()
