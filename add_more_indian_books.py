import pandas as pd
import random
import uuid

# Additional Indian books dataset to add
more_indian_books = [
    # Sudha Murty
    {
        "Title": "Wise and Otherwise",
        "Author_Name": "Sudha Murty",
        "Genre": "Non-Fiction",
        "Sub_Genre": "Memoir / Anecdotes",
        "Publication_Year": 2002,
        "Publisher": "East West Books",
        "Language": "English",
        "Book_Description": "A collection of 51 true stories based on the author's encounters with ordinary people, showcasing human nature in all its complexity.",
        "Keywords": "humanity, values, true stories, inspiration, india, life lessons"
    },
    {
        "Title": "How I Taught My Grandmother to Read",
        "Author_Name": "Sudha Murty",
        "Genre": "Fiction",
        "Sub_Genre": "Short Stories",
        "Publication_Year": 2004,
        "Publisher": "Penguin Books",
        "Language": "English",
        "Book_Description": "A collection of heartwarming stories featuring themes of courage, resilience, and compassion.",
        "Keywords": "grandmother, education, family, heartwarming, values"
    },
    {
        "Title": "The Day I Stopped Drinking Milk",
        "Author_Name": "Sudha Murty",
        "Genre": "Non-Fiction",
        "Sub_Genre": "Anecdotes",
        "Publication_Year": 2012,
        "Publisher": "Penguin Books",
        "Language": "English",
        "Book_Description": "Extraordinary tales of ordinary people from villages, towns, and cities across India.",
        "Keywords": "ordinary people, villages, inspiration, real life"
    },
    {
        "Title": "Mahashweta",
        "Author_Name": "Sudha Murty",
        "Genre": "Fiction",
        "Sub_Genre": "Social Issue",
        "Publication_Year": 2000,
        "Publisher": "Macmillan",
        "Language": "English",
        "Book_Description": "A moving story about a woman who discovers she has leukoderma and faces abandonment by her husband and society.",
        "Keywords": "leukoderma, resilience, women empowerment, society, struggle"
    },
    
    # R. K. Narayan
    {
        "Title": "Swami and Friends",
        "Author_Name": "R. K. Narayan",
        "Genre": "Fiction",
        "Sub_Genre": "Children's Literature",
        "Publication_Year": 1935,
        "Publisher": "Hamish Hamilton",
        "Language": "English",
        "Book_Description": "Set in British India, this classic traces the adventures of a ten-year-old boy, Swami, in the fictional town of Malgudi.",
        "Keywords": "childhood, malgudi, school, innocence, british india"
    },
    {
        "Title": "The Bachelor of Arts",
        "Author_Name": "R. K. Narayan",
        "Genre": "Fiction",
        "Sub_Genre": "Coming-of-age",
        "Publication_Year": 1937,
        "Publisher": "Thomas Nelson",
        "Language": "English",
        "Book_Description": "The story follows the transition of an Indian youth, Chandran, from student life to navigating the complex adult world.",
        "Keywords": "college, love, marriage, tradition, youth"
    },
    {
        "Title": "The English Teacher",
        "Author_Name": "R. K. Narayan",
        "Genre": "Fiction",
        "Sub_Genre": "Literary Fiction",
        "Publication_Year": 1945,
        "Publisher": "Eyre & Spottiswoode",
        "Language": "English",
        "Book_Description": "A semi-autobiographical novel detailing the life of an English teacher in Malgudi and his search for inner peace after a personal tragedy.",
        "Keywords": "tragedy, spirituality, teacher, malgudi, love"
    },

    # A.P.J. Abdul Kalam
    {
        "Title": "Wings of Fire",
        "Author_Name": "A. P. J. Abdul Kalam",
        "Genre": "Biography",
        "Sub_Genre": "Autobiography",
        "Publication_Year": 1999,
        "Publisher": "Universities Press",
        "Language": "English",
        "Book_Description": "The autobiography of the 'Missile Man of India' and former President, detailing his journey from humble beginnings to a renowned scientist.",
        "Keywords": "inspiration, science, space, missiles, leadership, president"
    },
    {
        "Title": "Ignited Minds",
        "Author_Name": "A. P. J. Abdul Kalam",
        "Genre": "Non-Fiction",
        "Sub_Genre": "Motivational",
        "Publication_Year": 2002,
        "Publisher": "Penguin Books",
        "Language": "English",
        "Book_Description": "A book that examines why India is not realizing its potential and provides a roadmap for the youth to build a developed nation.",
        "Keywords": "youth, potential, future, vision, development"
    },

    # Ruskin Bond
    {
        "Title": "The Blue Umbrella",
        "Author_Name": "Ruskin Bond",
        "Genre": "Fiction",
        "Sub_Genre": "Children's Literature",
        "Publication_Year": 1980,
        "Publisher": "Rupa & Co",
        "Language": "English",
        "Book_Description": "A charming story about a young girl in a Garhwal village who obtains a beautiful blue umbrella that becomes the envy of the entire village.",
        "Keywords": "mountains, village, innocence, greed, himalayas"
    },
    {
        "Title": "The Room on the Roof",
        "Author_Name": "Ruskin Bond",
        "Genre": "Fiction",
        "Sub_Genre": "Coming-of-age",
        "Publication_Year": 1956,
        "Publisher": "André Deutsch",
        "Language": "English",
        "Book_Description": "An orphaned Anglo-Indian boy runs away from his strict guardian and discovers freedom and friendship in Dehradun.",
        "Keywords": "dehradun, teenage, friendship, freedom, identity"
    },

    # Munshi Premchand
    {
        "Title": "Godan",
        "Author_Name": "Munshi Premchand",
        "Genre": "Fiction",
        "Sub_Genre": "Classic",
        "Publication_Year": 1936,
        "Publisher": "Saraswati Press",
        "Language": "Hindi",
        "Book_Description": "Considered one of the greatest Hindi novels, highlighting the socio-economic deprivation and exploitation of the village poor.",
        "Keywords": "peasants, exploitation, poverty, village, cow, classic"
    },

    # Rabindranath Tagore
    {
        "Title": "Gitanjali",
        "Author_Name": "Rabindranath Tagore",
        "Genre": "Poetry",
        "Sub_Genre": "Spiritual",
        "Publication_Year": 1910,
        "Publisher": "Macmillan",
        "Language": "English",
        "Book_Description": "A collection of profound poems that earned the author the Nobel Prize in Literature, reflecting deep spiritual and philosophical insights.",
        "Keywords": "poetry, spiritual, devotion, nobel prize, soul"
    },

    # Khaled Hosseini (Not Indian, but highly popular in the subcontinent - let's replace with an Indian author to stay strict to the prompt)
    {
        "Title": "The Inheritance of Loss",
        "Author_Name": "Kiran Desai",
        "Genre": "Fiction",
        "Sub_Genre": "Literary Fiction",
        "Publication_Year": 2006,
        "Publisher": "Grove Press",
        "Language": "English",
        "Book_Description": "A Booker Prize-winning novel that explores themes of colonialism, identity, and the lingering effects of the past in a changing world.",
        "Keywords": "identity, colonialism, himalayas, globalization, conflict"
    },
    {
        "Title": "The Great Indian Novel",
        "Author_Name": "Shashi Tharoor",
        "Genre": "Fiction",
        "Sub_Genre": "Satire",
        "Publication_Year": 1989,
        "Publisher": "Viking Press",
        "Language": "English",
        "Book_Description": "A satirical retelling of the Mahabharata set in the context of the Indian Independence movement and post-independence history.",
        "Keywords": "satire, politics, mahabharata, history, independence"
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
    
    for idx, book in enumerate(more_indian_books):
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
            "Number_of_Ratings": random.randint(5000, 80000),
            "Number_of_Pages": random.randint(150, 600),
            "Availability_Status": random.choice(["Available", "Reserved", "Checked Out"]),
            "Popularity_Score": random.randint(75, 100),
            "Recommended_Age_Group": "Children" if book["Sub_Genre"] == "Children's Literature" else "All Ages",
            "Book_Description": book["Book_Description"],
            "Keywords": book["Keywords"]
        }
        new_rows.append(row)
        
    new_df = pd.DataFrame(new_rows)
    
    # Append to existing
    combined_df = pd.concat([df, new_df], ignore_index=True)
    
    print(f"Adding {len(new_rows)} new Indian books by Sudha Murty, R.K. Narayan, etc.")
    combined_df.to_csv(file_path, index=False)
    print("Dataset updated successfully!")

if __name__ == "__main__":
    main()
