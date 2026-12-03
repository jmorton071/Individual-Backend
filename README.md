# Individual-Backend

Project Title: Inventory Manager Backend
Brief Description: A backend/api system that uses SQL to keep track of inventory on hand, where it came from, how much it cost, and when it was bought
Technologies Used: Node.js, SQL, Thunderclient
Database Used: SQL database "inventory"
Database Structure / Main Data Model 
API Endpoints:
  id: integer primary key
  name: text
  price: integer
  purchaseDate: text
  supplier: text
Instructions for Running the Project
  1. Download from GitHub
  2. Open in VSCode
  3. Open terminal
  4. Type "npm run dev"
How to Test the API:
  1. Open Thunderclient
  2. Use a "Put," "Get," "Post," or "Delete" request
  3. Fill in body if put/post
Challenges:
  I had a lot of trouble getting the different modules to interact with one another properly. I realized the majority of the problem was that I had typos in the code, for example "changed" instead of "changes," which led to errors and glitches.
Future Improvements:
  I would like to include a way to count the number of units remaining. For example, if I could say that fifteen units of a certain item were sold, a counter for how many are in the inventory could keep track.

# Useful Functions
Method | Endpoint | Description <br />
GET | /api/inventory | Get all inventory items <br />
GET | /api/inventory/id | Get inventory item with that ID <br />
POST | /api/inventory | Create new inventory item <br />
PUT | /api/inventory/id | Update existing item <br />
DELETE | /api/inventory/id | Remove item from database
