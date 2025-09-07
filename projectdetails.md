Garage Management System: Project Requirements Document
1. Functional Requirements
This section details the specific functionalities the system must perform.

1.1. User Authentication

Sign-up/Login: The system must allow users to create an account and log in using an email and password.

Social Login: The system must support sign-in/sign-up via a Google account.

Authentication Mechanism: The system must use JSON Web Tokens (JWT) for secure session management after a user logs in.

1.2. Location-Based Search

Geolocation: The system must automatically detect the user's current location using GPS or Geolocation API.

Nearby Garages: The system must display a list of garages within a 3-5 km radius of the user's location.

1.3. Garage Discovery

Map View: The system must display nearby garages on a map using an API like Google Maps or Leaflet.

List View: The system must provide a list view of the nearby garages, showing key information like name, rating, and distance.

1.4. Filtering & Sorting

The system must allow users to filter search results based on the following criteria:

Vehicle Type (Bike, Car)

Price Range

User Rating

Availability (24x7)

Distance

The system must allow users to sort search results based on the same criteria (Price, Rating, Distance).

1.5. Garage Details Page

The system must have a dedicated page for each garage, displaying the following information:

Garage Name

A list of services offered (e.g., oil change, tire repair, full service).

Opening hours.

Multiple images of the garage.

User ratings and reviews.

Contact number.

1.6. Service Selection

On the garage details page, users must be able to select one or more services from the list provided by the garage owner.

1.7. Booking Slot Selection

Users must be able to select an available date and a specific time slot for their chosen service(s).

1.8. Payment

Online Payment: The system must integrate with a payment gateway (e.g., Razorpay or Stripe) to support online payments via UPI, card, and digital wallets.

Cash on Service: The system must offer an option for users to pay with cash upon completion of the service.

1.9. Booking Status Tracking

The system must provide a mechanism for users to track the status of their booking. The status must transition through the following states:

Pending: The booking has been made but not yet accepted by the garage.

Accepted: The garage has confirmed the booking.

In Service: The vehicle is currently being worked on by the garage.

Completed: The service has been finished.

2. Non-Functional Requirements
These are the quality attributes of the system that are not directly related to its core functionality.

2.1. Performance

The garage search and map views must load within 3 seconds.

API calls for booking and status updates must have a response time of less than 1 second.

2.2. Scalability

The system must be able to support a large number of users and garages simultaneously without a significant degradation in performance.

2.3. Security

All user data, including personal and payment information, must be encrypted at rest and in transit.

JWT tokens must be managed securely to prevent unauthorized access.

2.4. Usability

The user interface must be intuitive and easy to navigate for users with varying technical skills.

The design should be responsive and work seamlessly on mobile, tablet, and desktop devices.

2.5. Reliability

The system must have an uptime of 99.9%.

Booking information must be stored and backed up to prevent data loss.

3. User Stories
These stories describe the desired features from the perspective of different users.

3.1. As a User

As a user, I want to sign up with my email address and a password, so that I can create a personal account.

As a user, I want to log in with my Google account, so that I don't have to remember another set of credentials.

As a user, I want the system to automatically detect my location, so that I can easily find nearby garages.

As a user, I want to see garages on a map and in a list view, so that I can choose the best way to browse them.

As a user, I want to filter and sort garages by price and ratings, so that I can quickly find the best deal and service.

As a user, I want to see detailed information about a garage, including services and images, so that I can make an informed decision.

As a user, I want to choose my service and book a time slot, so that I can schedule my vehicle's service at my convenience.

As a user, I want to have multiple payment options, so that I can pay in a way that's convenient for me.

As a user, I want to track the status of my booking, so that I know when to expect my vehicle to be ready.

3.2. As a Garage Owner

As a garage owner, I want to list my garage's services and prices, so that users can see what I offer.

As a garage owner, I want to accept or decline incoming booking requests, so that I can manage my schedule efficiently.

As a garage owner, I want to update the status of a booking, so that the user is always informed.

As a garage owner, I want to receive payments from online bookings, so that the transaction is seamless.