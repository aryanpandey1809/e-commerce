# QuickKart Deployment Checklist

## Pre-Deployment Requirements

### 1. Environment Variables
Make sure you have the following environment variables ready:

#### Server Environment Variables:
- `MONGO_URI` - MongoDB connection string (Atlas or local)
- `JWT_SECRET` - Strong JWT secret key
- `RAZORPAY_KEY_ID` - Your Razorpay key ID
- `RAZORPAY_KEY_SECRET` - Your Razorpay key secret
- `FRONTEND_URL` - Your frontend URL (e.g., https://your-frontend.vercel.app)

#### Client Environment Variables:
- `VITE_API_URL` - Your backend API URL (e.g., https://your-backend.vercel.app)

### 2. MongoDB Setup
- Create a MongoDB Atlas cluster or use a local MongoDB instance
- Whitelist your IP address in MongoDB Atlas (or use 0.0.0.0/0 for development)
- Create a database user with read/write permissions

### 3. Razorpay Account
- Create a Razorpay account at https://razorpay.com/
- Generate API keys from the dashboard
- For production, switch to live mode and update the keys

### 4. Domain Configuration (Optional)
- Purchase a domain name (if required)
- Configure DNS settings to point to your deployed application

## Deployment Steps

### Backend Deployment (Vercel)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy Backend**:
   ```bash
   cd server
   vercel --prod
   ```

4. **Set Environment Variables in Vercel**:
   - Go to your Vercel dashboard
   - Navigate to your backend project
   - Go to Settings > Environment Variables
   - Add all the required environment variables listed above

5. **Redeploy**:
   - After setting environment variables, redeploy the backend
   - This ensures the application picks up the new environment variables

### Frontend Deployment (Vercel)

1. **Deploy Frontend**:
   ```bash
   cd client
   vercel --prod
   ```

2. **Set Environment Variables in Vercel**:
   - Go to your Vercel dashboard
   - Navigate to your frontend project
   - Go to Settings > Environment Variables
   - Add `VITE_API_URL` with your backend URL

3. **Configure Build Settings**:
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Database Seeding

1. **Run Seed Script**:
   - Update the seed script with your production MongoDB URI
   - Run the seed script to populate initial data:
   ```bash
   cd server
   node seed.js
   ```

### Post-Deployment Testing

1. **API Health Check**:
   - Visit your backend URL + `/api/health`
   - Should return: `{"status": "OK", "message": "QuickKart API is running!"}`

2. **Frontend Loading**:
   - Visit your frontend URL
   - Ensure all pages load correctly
   - Check that products are displayed

3. **Authentication Testing**:
   - Try to register a new user
   - Login with the new credentials
   - Verify JWT token is stored correctly

4. **Cart Functionality**:
   - Add products to cart
   - Verify cart persists across page refreshes

5. **Checkout Process**:
   - Proceed to checkout with items in cart
   - Test both COD and online payment options

6. **Admin Panel**:
   - Access admin panel with admin credentials
   - Verify product management functionality

## SEO and Performance Optimization

### Google Search Console
1. **Verify Ownership**:
   - Add your site to Google Search Console
   - Verify ownership through DNS or HTML tag

2. **Submit Sitemap**:
   - Create a sitemap.xml file
   - Submit to Google Search Console

### Performance Monitoring
1. **Google PageSpeed Insights**:
   - Test your site's performance
   - Address any issues identified

2. **Lighthouse Testing**:
   - Run Lighthouse audits regularly
   - Monitor performance metrics

## Security Considerations

### 1. HTTPS
- Ensure your site uses HTTPS (Vercel provides this automatically)

### 2. CORS Configuration
- Verify CORS settings in your backend
- Allow only your frontend domain

### 3. Rate Limiting
- Consider implementing rate limiting for API endpoints
- Protect against abuse and DDoS attacks

### 4. Input Validation
- Ensure all user inputs are properly validated
- Sanitize data before storing in database

## Monitoring and Maintenance

### 1. Error Tracking
- Set up error tracking (e.g., Sentry)
- Monitor for any runtime errors

### 2. Logging
- Implement proper logging in your backend
- Monitor logs for unusual activity

### 3. Database Monitoring
- Monitor MongoDB performance
- Set up alerts for database issues

### 4. Regular Updates
- Keep dependencies up to date
- Regular security audits

## Troubleshooting Common Issues

### 1. Environment Variables Not Loading
- Double-check variable names in Vercel dashboard
- Ensure variables are set for the correct environment (Production)

### 2. Database Connection Issues
- Verify MongoDB URI is correct
- Check IP whitelist settings in MongoDB Atlas

### 3. CORS Errors
- Verify `FRONTEND_URL` environment variable
- Check CORS configuration in backend

### 4. Payment Gateway Issues
- Verify Razorpay keys are correct
- Check if keys are for test or live mode

## Support

If you encounter any issues during deployment, refer to:
- Vercel documentation: https://vercel.com/docs
- MongoDB Atlas documentation: https://docs.atlas.mongodb.com/
- Razorpay documentation: https://razorpay.com/docs/

For application-specific issues, check the server logs and browser console for error messages.