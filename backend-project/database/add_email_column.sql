-- SQL Command to Add Email Field to Existing Users Table
-- Run this command if you already have the Users table without the email column

ALTER TABLE Users ADD COLUMN email VARCHAR(255) UNIQUE AFTER username;

-- Make it NOT NULL (after adding sample data if needed)
-- ALTER TABLE Users MODIFY email VARCHAR(255) NOT NULL UNIQUE;

-- If you want to update existing users with a default email format:
UPDATE Users SET email = CONCAT(username, '@btbs.local') WHERE email IS NULL;

-- Then make it NOT NULL
ALTER TABLE Users MODIFY email VARCHAR(255) NOT NULL;
