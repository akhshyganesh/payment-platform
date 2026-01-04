require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Retailer = require('../models/Retailer');
const Payment = require('../models/Payment');
const Terms = require('../models/Terms');
const logger = require('../utils/logger');

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    logger.info('Database connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Retailer.deleteMany({});
    await Payment.deleteMany({});
    await Terms.deleteMany({});

    logger.info('Existing data cleared');

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@paymentgateway.com',
      password: 'Admin@123',
      role: 'admin',
      isActive: true,
    });

    logger.info('Admin user created');

    // Create maintainer user
    const maintainer = await User.create({
      username: 'maintainer',
      email: 'maintainer@paymentgateway.com',
      password: 'Maintainer@123',
      role: 'maintainer',
      isActive: true,
    });

    logger.info('Maintainer user created');

    // Create retailer users
    const retailer1User = await User.create({
      username: 'retailer1',
      email: 'retailer1@example.com',
      password: 'Retailer@123',
      role: 'retailer',
      isActive: true,
      createdBy: admin._id,
    });

    const retailer2User = await User.create({
      username: 'retailer2',
      email: 'retailer2@example.com',
      password: 'Retailer@123',
      role: 'retailer',
      isActive: true,
      createdBy: admin._id,
    });

    const retailer3User = await User.create({
      username: 'retailer3',
      email: 'retailer3@example.com',
      password: 'Retailer@123',
      role: 'retailer',
      isActive: false, // Pending approval
      createdBy: admin._id,
    });

    const retailer4User = await User.create({
      username: 'retailer4',
      email: 'retailer4@example.com',
      password: 'Retailer@123',
      role: 'retailer',
      isActive: false, // Rejected
      createdBy: admin._id,
    });

    logger.info('Retailer users created');

    // Create retailers with different approval statuses
    const retailer1 = await Retailer.create({
      name: 'TechStore Inc',
      userId: retailer1User._id,
      status: 'active',
      approvalStatus: 'approved',
      approvedBy: admin._id,
      approvedAt: new Date(),
      businessDetails: {
        businessName: 'TechStore Inc',
        businessType: 'Electronics',
        registrationNumber: 'REG001',
        address: {
          street: '123 Tech Street',
          city: 'San Francisco',
          state: 'CA',
          postalCode: '94102',
          country: 'USA',
        },
        contactPerson: {
          name: 'John Doe',
          email: 'john@techstore.com',
          phone: '+1-555-0101',
        },
        taxId: 'TAX001',
      },
      commissionRate: 2.5,
      apiKey: 'pk_' + Math.random().toString(36).substring(2, 15),
      createdBy: admin._id,
    });

    const retailer2 = await Retailer.create({
      name: 'Fashion Hub',
      userId: retailer2User._id,
      status: 'active',
      approvalStatus: 'approved',
      approvedBy: admin._id,
      approvedAt: new Date(),
      businessDetails: {
        businessName: 'Fashion Hub Ltd',
        businessType: 'Clothing',
        registrationNumber: 'REG002',
        address: {
          street: '456 Style Avenue',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'USA',
        },
        contactPerson: {
          name: 'Jane Smith',
          email: 'jane@fashionhub.com',
          phone: '+1-555-0102',
        },
        taxId: 'TAX002',
      },
      commissionRate: 3.0,
      apiKey: 'pk_' + Math.random().toString(36).substring(2, 15),
      createdBy: admin._id,
    });

    const retailer3 = await Retailer.create({
      name: 'Book World',
      userId: retailer3User._id,
      status: 'inactive',
      approvalStatus: 'pending',
      businessDetails: {
        businessName: 'Book World LLC',
        businessType: 'Books',
        registrationNumber: 'REG003',
        address: {
          street: '789 Read Road',
          city: 'Boston',
          state: 'MA',
          postalCode: '02101',
          country: 'USA',
        },
        contactPerson: {
          name: 'Mike Johnson',
          email: 'mike@bookworld.com',
          phone: '+1-555-0103',
        },
        taxId: 'TAX003',
      },
      commissionRate: 2.0,
      createdBy: admin._id,
    });

    const retailer4 = await Retailer.create({
      name: 'Gadget Galaxy',
      userId: retailer4User._id,
      status: 'inactive',
      approvalStatus: 'rejected',
      approvedBy: admin._id,
      approvedAt: new Date(),
      rejectionReason: 'Incomplete business documentation provided',
      businessDetails: {
        businessName: 'Gadget Galaxy Corp',
        businessType: 'Electronics',
        registrationNumber: 'REG004',
        address: {
          street: '321 Tech Lane',
          city: 'Seattle',
          state: 'WA',
          postalCode: '98101',
          country: 'USA',
        },
        contactPerson: {
          name: 'Sarah Williams',
          email: 'sarah@gadgetgalaxy.com',
          phone: '+1-555-0104',
        },
        taxId: 'TAX004',
      },
      commissionRate: 2.5,
      createdBy: admin._id,
    });

    logger.info('Retailers created (2 approved, 1 pending, 1 rejected)');

    // Create payments (only for approved retailers)
    const payments = [];
    const statuses = ['success', 'failed', 'pending', 'refunded'];
    const retailers = [retailer1, retailer2, retailer3];

    // Generate payments for the last 90 days
    for (let i = 0; i < 150; i++) {
      const daysAgo = Math.floor(Math.random() * 90);
      const createdAt = new Date();
      createdAt.setDate(createdAt.getDate() - daysAgo);

      const retailer = retailers[Math.floor(Math.random() * retailers.length)];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const amount = (Math.random() * 1000 + 10).toFixed(2);

      payments.push({
        retailerId: retailer._id,
        amount: parseFloat(amount),
        currency: 'USD',
        status,
        cardHolderName: `Customer ${i + 1}`,
        cardLast4Digits: String(Math.floor(1000 + Math.random() * 9000)),
        expiryDate: `${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}/${(
          new Date().getFullYear() +
          Math.floor(Math.random() * 5)
        )
          .toString()
          .slice(-2)}`,
        transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
        paymentGatewayRef: `PG_${Math.random().toString(36).substring(2, 15)}`,
        paymentMethod: ['credit_card', 'debit_card', 'wallet'][Math.floor(Math.random() * 3)],
        customerEmail: `customer${i + 1}@example.com`,
        description: `Payment for order #${1000 + i}`,
        failureReason: status === 'failed' ? 'Insufficient funds' : undefined,
        createdAt,
      });
    }

    await Payment.insertMany(payments);
    logger.info(`${payments.length} payments created`);

    // Create terms and conditions
    await Terms.create({
      title: 'Payment Gateway Terms and Conditions',
      description: `
# Terms and Conditions for Payment Gateway

## 1. Acceptance of Terms
By accessing and using this payment gateway service, you accept and agree to be bound by the terms and provision of this agreement.

## 2. Service Description
Our payment gateway provides secure transaction processing for online merchants and retailers.

## 3. User Obligations
- Maintain the confidentiality of your account credentials
- Provide accurate and complete information
- Comply with all applicable laws and regulations

## 4. Payment Processing
- All transactions are processed securely
- Card details are encrypted and not stored
- Transaction fees apply as per your agreement

## 5. Liability
We are not liable for any indirect, incidental, or consequential damages arising from the use of this service.

## 6. Termination
We reserve the right to terminate or suspend access to our service immediately, without prior notice.

## 7. Changes to Terms
We reserve the right to modify these terms at any time. Your continued use of the service constitutes acceptance of any changes.

Last updated: ${new Date().toISOString().split('T')[0]}
      `,
      version: '1.0.0',
      isActive: true,
      createdBy: admin._id,
    });

    logger.info('Terms and conditions created');

    logger.info('✅ Database seeding completed successfully!');
    logger.info('\n=== LOGIN CREDENTIALS ===');
    logger.info('Admin:');
    logger.info('  Email: admin@paymentgateway.com');
    logger.info('  Password: Admin@123');
    logger.info('\nMaintainer:');
    logger.info('  Email: maintainer@paymentgateway.com');
    logger.info('  Password: Maintainer@123');
    logger.info('\nRetailer 1:');
    logger.info('  Email: retailer1@example.com');
    logger.info('  Password: Retailer@123');
    logger.info('\nRetailer 2:');
    logger.info('  Email: retailer2@example.com');
    logger.info('  Password: Retailer@123');
    logger.info('\nRetailer 3:');
    logger.info('  Email: retailer3@example.com');
    logger.info('  Password: Retailer@123');
    logger.info('========================\n');

    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
