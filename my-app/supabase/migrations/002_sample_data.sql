-- Insert sample rooms
INSERT INTO rooms (name, description, price, max_guests, amenities, images, size, bed_type, available) VALUES
(
    'Deluxe Room',
    'Spacious room with city view and modern amenities',
    199.00,
    2,
    ARRAY['Free WiFi', 'Air Conditioning', 'Mini Bar', 'Room Service', 'Flat Screen TV', 'Work Desk'],
    ARRAY['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    '35 sqm',
    'King Bed',
    true
),
(
    'Executive Suite',
    'Luxurious suite with separate living area and premium services',
    399.00,
    4,
    ARRAY['Free WiFi', 'Balcony', 'Jacuzzi', 'Butler Service', 'Living Room', 'Kitchenette', 'Premium Amenities'],
    ARRAY['https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    '65 sqm',
    'King Bed + Sofa Bed',
    true
),
(
    'Presidential Suite',
    'The ultimate luxury experience with panoramic views',
    799.00,
    6,
    ARRAY['Free WiFi', 'Private Terrace', 'Personal Chef', 'Limousine Service', 'Panoramic Views', 'Multiple Bedrooms', 'Dining Room'],
    ARRAY['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    '120 sqm',
    '2x King Beds',
    true
),
(
    'Standard Room',
    'Comfortable accommodation with essential amenities',
    129.00,
    2,
    ARRAY['Free WiFi', 'Air Conditioning', 'Flat Screen TV', 'Private Bathroom'],
    ARRAY['https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    '25 sqm',
    'Queen Bed',
    true
),
(
    'Family Room',
    'Spacious room perfect for families with connecting spaces',
    279.00,
    4,
    ARRAY['Free WiFi', 'Air Conditioning', 'Mini Bar', 'Family Entertainment', 'Connecting Rooms', 'Baby Crib Available'],
    ARRAY['https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    '45 sqm',
    'King Bed + Bunk Beds',
    true
),
(
    'Junior Suite',
    'Elegant room with seating area and enhanced amenities',
    299.00,
    3,
    ARRAY['Free WiFi', 'Seating Area', 'Mini Bar', 'Room Service', 'City View', 'Premium Linens'],
    ARRAY['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
    '45 sqm',
    'King Bed + Sofa',
    true
);

-- Insert sample reviews (you would need actual user IDs for this to work)
-- These are just examples of the structure
/*
INSERT INTO reviews (user_id, guest_name, rating, comment, date, verified) VALUES
(
    '00000000-0000-0000-0000-000000000000', -- Replace with actual user ID
    'Sarah Johnson',
    5,
    'Absolutely wonderful stay! The service was impeccable and the room was stunning.',
    '2025-01-15',
    true
),
(
    '00000000-0000-0000-0000-000000000000', -- Replace with actual user ID
    'Michael Chen',
    5,
    'Perfect location and amazing amenities. Will definitely be back!',
    '2025-01-10',
    true
),
(
    '00000000-0000-0000-0000-000000000000', -- Replace with actual user ID
    'Emily Davis',
    4,
    'Great hotel with excellent facilities. The spa was incredibly relaxing.',
    '2025-01-08',
    true
);
*/
