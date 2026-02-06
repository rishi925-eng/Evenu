-- Sample Users
INSERT INTO users (name, email, password, phone, role, id_verified) VALUES
('John Doe', 'john@example.com', '$2a$10$hashedpassword', '+919876543210', 'host', true),
('Jane Smith', 'jane@example.com', '$2a$10$hashedpassword', '+919876543211', 'guest', true),
('Mike Wilson', 'mike@example.com', '$2a$10$hashedpassword', '+919876543212', 'host', false);

-- Sample Homes
INSERT INTO homes (user_id, title, address, city, capacity, price_per_hr, allowed_events, rules, amenities, rating, status) VALUES
(1, 'Elegant Garden Villa', 'Bandra West, Mumbai', 'Mumbai', 150, 5000, 'birthday,wedding,corporate', 'No smoking, No loud music after 11 PM', 'Parking,WiFi,Catering,Sound System', 4.8, 'active'),
(1, 'Rooftop Terrace Paradise', 'Koramangala, Bangalore', 'Bangalore', 80, 3500, 'birthday,corporate,workshop', 'No smoking, Respect neighbors', 'WiFi,Projector,Sound System', 4.5, 'active'),
(3, 'Modern Banquet Hall', 'Connaught Place, Delhi', 'Delhi', 200, 7000, 'wedding,corporate,conference', 'Professional events only', 'AC,Parking,Catering,Stage', 4.9, 'active');

-- Sample Bookings
INSERT INTO bookings (home_id, guest_id, event_type, date, start_time, end_time, guests, total_price, status) VALUES
(1, 2, 'birthday', '2026-02-15', '18:00:00', '23:00:00', 100, 25000, 'confirmed'),
(2, 2, 'corporate', '2026-02-20', '09:00:00', '17:00:00', 50, 28000, 'pending');

-- Sample Payments
INSERT INTO payments (booking_id, amount, payment_mode, payment_status, transaction_id) VALUES
(1, 25000, 'razorpay', 'completed', 'pay_abc123xyz');

-- Sample Reviews
INSERT INTO reviews (booking_id, rating, comment) VALUES
(1, 5, 'Amazing space! Perfect for our party. Host was very cooperative.');

-- Sample AI Risk Logs
INSERT INTO ai_risk_log (booking_id, risk_score, risk_level, flagged, recommendations) VALUES
(1, 25.5, 'low', false, 'Standard booking procedures apply'),
(2, 45.2, 'medium', false, 'First-time large event - verify contact details');
