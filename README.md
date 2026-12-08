#  Train Booking Application

A full-stack Train Booking Application built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. The application provides users with a seamless experience to search for trains, check seat availability, book tickets, make online payments through Razorpay, and manage their booking history.

##  Problem Statement

The problem I aimed to solve was providing users with a seamless experience to search for trains, check seat availability, and book tickets — all in one place.

Instead of going through multiple steps or platforms, users can search for trains based on their source, destination, and journey date, select their preferred train, add passenger details, complete payments, and manage their bookings through a single application.

##  Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB | Database management |
| Mongoose | MongoDB object modeling |
| JavaScript | Application development |
| JWT | Authentication and authorization |
| Razorpay | Payment gateway integration |
| HTML & CSS | UI structure and styling |

##  Features

### 1. User Authentication
- User registration and login.
- JWT-based authentication.
- Protected routes for authenticated users.

### 2. Train Search
- Search trains using source and destination stations.
- Select the journey date.
- Retrieve matching trains based on search criteria.
- View train details and seat availability.

### 3. Train Selection
- Display a list of available trains.
- Select a preferred train.
- View journey information and available seats.

### 4. Passenger Management
- Add passenger details during booking.
- Select the number of passengers.
- Calculate the total ticket fare based on passenger count.

### 5. Online Payment Integration
- Integrated Razorpay payment gateway.
- Supports UPI, debit cards, credit cards, and other available payment methods.
- Backend payment verification.
- Booking confirmation after successful payment processing.

### 6. Booking Management
- Store booking details in MongoDB.
- Update seat availability after successful bookings.
- View previous bookings.
- Access passenger and journey details through booking history.

### 7. Concurrent Booking Handling
- Handle multiple users attempting to book seats simultaneously.
- Use MongoDB transactions to maintain database consistency.
- Prevent duplicate seat allocations through concurrency-safe seat updates.

##  Application Workflow

The application follows a step-by-step train reservation process.

**Step 1: Launch the Application**

When users launch the application, they are navigated to the train search page.

**Step 2: Search for Trains**

Users enter their:
- Source station (From)
- Destination station (To)
- Journey date

The frontend sends the search request to the backend, which retrieves matching trains from the database.

**Step 3: Select a Train**

The application displays a list of matching trains with journey details and seat availability.

Users can select their preferred train to proceed with booking.

**Step 4: Enter Passenger Details**

Users navigate to the booking page, where they can:
- Add passenger information.
- Select the number of passengers.
- Review train and journey details.
- Check the total ticket fare.

**Step 5: Complete Payment**

Users proceed to Razorpay Checkout to complete their payment using supported methods such as UPI, debit cards, or credit cards.

**Step 6: Booking Confirmation**

After successful payment verification, the backend processes the booking and updates the seat availability.

The booking and passenger details are stored in MongoDB.

**Step 7: Booking History**

Users can navigate to their booking history and view their previous reservations and booking details.

##  Technical Challenges & Solutions

### Handling Concurrent Bookings

**Challenge:**

One of the biggest challenges I faced was handling concurrent bookings.

Multiple users could attempt to book the same seat at the same time. This could result in duplicate seat allocations, incorrect availability, and inconsistent booking records.

**Solution:**

I addressed this challenge using MongoDB transactions to maintain consistency across booking operations.

- Used MongoDB transactions to group related database operations into a single atomic transaction.
- Checked seat availability before confirming a booking.
- Used concurrency-safe database updates to ensure that the same seat could not be allocated to multiple users.
- Updated seat availability and created booking records within the transaction.
- Used transaction rollback to prevent partial database updates if an operation failed.

**Outcome:**

This approach helps prevent duplicate seat allocations and maintains consistent seat availability when multiple users attempt to book seats simultaneously.

##  Project Structure

```text
train-booking-app/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── assets/
│   │   └── App.js
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   └── server.js
│
└── README.md
```

*Note: This is a representative folder structure. Update it according to your actual project structure.*

##  Installation and Setup

Follow the instructions below to run the application locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm (Node Package Manager)
- MongoDB
- Git
- Razorpay account for payment integration

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project directory:

```bash
cd IRCTC
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install the required dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Replace the placeholder values with your actual credentials.

Start the backend server:

```bash
npm start
```

If your project uses Nodemon, you can start it using:

```bash
npm run dev
```

The backend server will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm install
```

If your application requires a frontend environment variable, configure the backend API URL.

For Create React App:

```env
REACT_APP_API_URL=http://localhost:5000
```

For Vite:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend application.

For Create React App:

```bash
npm start
```

For Vite:

```bash
npm run dev
```

The frontend will be available at the URL displayed in your terminal, commonly:

```text
http://localhost:3000
```

or:

```text
http://localhost:5173
```

##  Razorpay Payment Integration

Razorpay is integrated to provide a secure online payment experience during ticket booking.

The payment process follows these steps:

1. The user selects a train and enters passenger details.
2. The backend calculates the booking amount and creates a Razorpay order.
3. The frontend opens the Razorpay Checkout interface.
4. The user completes the payment using an available payment method.
5. The backend verifies the payment signature.
6. After successful verification, the booking is confirmed and seat availability is updated.

##  Database Management

MongoDB is used to store and manage application data.

The database maintains information such as:

- User details
- Train information
- Seat availability
- Passenger details
- Booking records
- Payment-related information

Mongoose is used to define schemas and interact with MongoDB.

**Note:** MongoDB transactions require a replica set or a sharded cluster. A standalone MongoDB server does not support multi-document transactions.

##  Security

- JWT-based authentication for protected routes.
- Environment variables for sensitive credentials.
- Backend-side payment signature verification.
- Server-side validation of booking requests.
- Concurrency-safe database operations for seat allocation.

##  Future Enhancements

- Ticket cancellation and refund management.
- Downloadable ticket receipts.
- Email and SMS booking notifications.
- Advanced train filtering and sorting.
- Real-time seat availability updates.
- Admin dashboard for train and booking management.

##  Author

**Srikanth**

Full Stack Developer | MERN Stack

---

If you find this project useful, feel free to explore the repository and share your feedback!
