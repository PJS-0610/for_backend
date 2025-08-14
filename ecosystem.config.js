module.exports = {
  apps: [
    {
      name: 'aws2-giot-backend',
      script: 'aws2-api/dist/main.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '2G',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        AWS_REGION: 'ap-northeast-2'
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3001,
        AWS_REGION: 'ap-northeast-2'
      },
      log_file: '/var/log/aws2-giot-app/backend.log',
      out_file: '/var/log/aws2-giot-app/backend-out.log',
      error_file: '/var/log/aws2-giot-app/backend-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      kill_timeout: 5000,
      restart_delay: 1000,
      max_restarts: 10,
      min_uptime: '10s',
      watch: false,
      ignore_watch: ['node_modules', 'logs', '.git'],
      source_map_support: true,
      instance_var: 'INSTANCE_ID',
      combine_logs: true
    },
    {
      name: 'aws2-giot-frontend',
      script: 'npm',
      args: 'start',
      cwd: '/opt/aws2-giot-app/frontend_backup',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
        BROWSER: 'none',
        CI: 'true'
      },
      env_production: {
        NODE_ENV: 'development',
        PORT: 3000,
        BROWSER: 'none',
        CI: 'true'
      },
      log_file: '/var/log/aws2-giot-app/frontend.log',
      out_file: '/var/log/aws2-giot-app/frontend-out.log',
      error_file: '/var/log/aws2-giot-app/frontend-error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      kill_timeout: 5000,
      restart_delay: 2000,
      max_restarts: 5,
      min_uptime: '10s',
      watch: false,
      ignore_watch: ['node_modules', 'logs', '.git', 'build'],
      instance_var: 'INSTANCE_ID',
      combine_logs: true
    }
  ],

  deploy: {
    production: {
      user: 'ec2-user',
      host: 'your-ec2-instance-ip',
      ref: 'origin/main',
      repo: 'https://github.com/your-username/aws2-giot-app.git',
      path: '/opt/aws2-giot-app',
      'pre-deploy-local': '',
      'post-deploy': 'npm install && npm run build:all && pm2 reload ecosystem.config.js --env production && npm run health-check',
      'pre-setup': 'sudo mkdir -p /var/log/aws2-giot-app && sudo chown ec2-user:ec2-user /var/log/aws2-giot-app',
      'post-setup': 'pm2 save && pm2 startup'
    },
    staging: {
      user: 'ec2-user',
      host: 'your-staging-instance-ip',
      ref: 'origin/develop',
      repo: 'https://github.com/your-username/aws2-giot-app.git',
      path: '/opt/aws2-giot-app-staging',
      'pre-deploy-local': '',
      'post-deploy': 'npm install && npm run build:all && pm2 reload ecosystem.config.js --env staging',
      'pre-setup': 'sudo mkdir -p /var/log/aws2-giot-app && sudo chown ec2-user:ec2-user /var/log/aws2-giot-app'
    }
  }
};