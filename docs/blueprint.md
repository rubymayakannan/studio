# **App Name**: Collage Bus Tracking System

## Core Features:

- User Authentication & Roles: Secure registration and login for Admin and Student users, allowing selection of their affiliated college and displaying appropriate interfaces based on their roles.
- Real-Time Bus Tracking: Display live bus locations on a Google Maps interface with real-time markers, showing estimated arrival times (ETA) for each bus stop, distance to upcoming stops, and real-time delay notifications for students and administrators. GPS coordinates and bus status are stored in Firestore.
- Route Monitoring & Display: Students can view detailed bus routes on a map, see all scheduled stops, and check estimated travel times. Administrators can manage and define routes for multiple colleges (e.g., Sathyabama, Jeppiaar Engineering College, Guru Nanak College), including start/end locations and an array of stops, with all route data stored in Firestore.
- Smart Seat Allotment: A system to visually show available seats and allow students to reserve them, preventing double-bookings and automatically updating seat availability, with reservation data stored in Firestore.
- Accident Red Alert System: Automated detection of bus accidents (e.g., via sensors or sudden GPS stop) triggering real-time red alert notifications to nearby buses, the Admin dashboard, and students on the affected bus via Firebase Cloud Messaging (FCM). All accident alerts are stored in Firestore.
- Admin Dashboard: A comprehensive dashboard providing administrators with a live map of all buses, real-time bus status (running/delayed), seat occupancy, route deviation alerts, accident alerts, and detailed bus analytics such as daily trips, average travel time, and seat utilization. All relevant bus data is stored in Firestore.
- Intelligent Incident Analysis & Communication Tool: Upon detection of an incident (e.g., accident or significant delay), a processing tool analyzes real-time bus telemetry, location, and contextual data to generate a concise incident summary and suggest critical communication messages for various stakeholders (e.g., students, parents, college staff).

## Style Guidelines:

- Primary color: A deep, professional blue (#1690CE) conveying reliability and academic focus.
- Background color: A very light, desaturated blue-gray (#F3F5F6) for a clean, spacious, and calming user experience.
- Accent color: A vibrant turquoise-cyan (#10BFD8) to highlight interactive elements, calls-to-action, and critical information.
- Headline and body text font: 'Inter', a grotesque-style sans-serif for its modern, neutral, and highly readable qualities across data-dense interfaces and varying screen sizes.
- Use a set of modern, minimalist line icons that clearly communicate functions such as navigation, safety alerts, seat reservation, and user roles.
- Implement a responsive, mobile-first design strategy, ensuring intuitive navigation and clear display of complex information (like maps and dashboards) on any device.
- Subtle, smooth animations for map marker updates, real-time data refreshes, and state changes (e.g., seat reservation success) to enhance user engagement without distraction.