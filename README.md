# Individual-Backend

Project Title: Inventory Manager Backend <br />
Brief Description: A backend/api system that uses SQL to keep track of inventory on hand, where it came from, how much it cost, and when it was bought <br />
Technologies Used: Node.js, SQL, Thunderclient <br />
Database Used: SQL database "inventory" <br />
Database Structure / Main Data Model <br />
  id: integer primary key <br />
  name: text <br />
  price: integer <br />
  purchaseDate: text <br />
  supplier: text <br />
API Endpoints: <br />
  Inventory <br />
Instructions for Running the Project <br />
  1. Download from GitHub
  2. Open in VSCode
  3. Open terminal
  4. Install Node modules
  5. Type "npm run dev"<br />
How to Test the API:
  1. Open Thunderclient
  2. Use a "Put," "Get," "Post," or "Delete" request
  3. Fill in body if put/post<br />
Challenges: <br />
  I had a lot of trouble getting the different modules to interact with one another properly. I realized the majority of the problem was that I had typos in the code, for example "changed" instead of "changes," which led to errors and glitches.
Future Improvements: <br />
  I would like to include a way to count the number of units remaining. For example, if I could say that fifteen units of a certain item were sold, a counter for how many are in the inventory could keep track.

# Useful Functions
Method | Endpoint | Description <br />
GET | /api/inventory | Get all inventory items <br />
GET | /api/inventory/id | Get inventory item with that ID <br />
POST | /api/inventory | Create new inventory item <br />
PUT | /api/inventory/id | Update existing item <br />
DELETE | /api/inventory/id | Remove item from database
