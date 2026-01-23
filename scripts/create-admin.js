import { sequelize } from '../src/config/database.js';
import { User } from '../src/models/user.js';

const createAdmin = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('Database connection established.');

    // Sync models
    await sequelize.sync();

    const adminEmail = 'admin@threatxpert.com';
    const adminPassword = 'Admin@123';
    const adminName = 'Admin User';

    // Check if admin already exists
    let admin = await User.findOne({ where: { email: adminEmail } });

    if (admin) {
      // Update existing admin
      admin.password = adminPassword;
      admin.name = adminName;
      admin.role = 'admin';
      admin.isApproved = true;
      await admin.save();
      console.log('✓ Admin user updated successfully!');
      console.log(`  Email: ${adminEmail}`);
      console.log(`  Password: ${adminPassword}`);
    } else {
      // Create new admin
      admin = await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
        isApproved: true
      });
      console.log('✓ Admin user created successfully!');
      console.log(`  Email: ${adminEmail}`);
      console.log(`  Password: ${adminPassword}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
};

createAdmin();
