/**
 * Script to generate test messages for the database
 */
const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

const testMessages = [
  {
    name: 'John Smith',
    email: 'john.smith@example.com',
    message: 'I really appreciate the quick response to my inquiry. Your customer service team was very helpful.'
  },
  {
    name: 'Emma Johnson',
    email: 'emma.j@example.com',
    message: 'The product works great, but I would like to suggest adding a dark mode option in the next update.'
  },
  {
    name: 'Michael Brown',
    email: 'mbrown@example.com',
    message: 'I found a small issue with the checkout process. Sometimes the payment doesn\'t process on the first attempt.'
  },
  {
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    message: 'Just wanted to say thank you for the excellent service! Will definitely recommend to my friends.'
  },
  {
    name: 'David Lee',
    email: 'dlee@example.com',
    message: 'Could you please provide more documentation about the API? I\'m having trouble integrating it with my application.'
  },
  {
    name: 'Jennifer Garcia',
    email: 'jgarcia@example.com',
    message: 'I love the new design of the website. It\'s much more intuitive and user-friendly now.'
  },
  {
    name: 'Robert Martinez',
    email: 'robert.m@example.com',
    message: 'I\'m experiencing some lag when using the application on my mobile device. Is this a known issue?'
  },
  {
    name: 'Lisa Taylor',
    email: 'lisa.t@example.com',
    message: 'The new feature you added last week is amazing! It has saved me so much time on my daily tasks.'
  },
  {
    name: 'James Anderson',
    email: 'james.a@example.com',
    message: 'I\'m considering upgrading to the premium plan. Could you tell me more about the additional benefits?'
  },
  {
    name: 'Patricia Thomas',
    email: 'p.thomas@example.com',
    message: 'I\'ve been using your service for over a year now and it has greatly improved my workflow. Thank you!'
  }
];

async function generateTestData() {
  try {
    // Create database connection
    const connection = await mysql.createConnection({
      host: process.env.APP_DB_HOST || 'localhost',
      port: parseInt(process.env.APP_DB_PORT || '3306', 10),
      user: process.env.APP_DB_USER || 'app',
      password: process.env.APP_DB_PASS || 'app',
      database: process.env.APP_DB_NAME || 'app'
    });

    console.log('Connected to database');
    
    // Clear existing messages (optional)
    // await connection.query('DELETE FROM user_messages');
    // console.log('Cleared existing messages');
    
    // Insert test messages
    for (const message of testMessages) {
      const [result] = await connection.query(
        'INSERT INTO user_messages (name, email, message) VALUES (?, ?, ?)',
        [message.name, message.email, message.message]
      );
      
      console.log(`Inserted message from ${message.name} with ID: ${result.insertId}`);
    }
    
    console.log('All test messages inserted successfully');
    
    // Close connection
    await connection.end();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error generating test data:', error);
    process.exit(1);
  }
}

generateTestData();
