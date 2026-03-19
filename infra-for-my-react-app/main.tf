#provider block
provider "aws" {
  region = "ap-south-1" 
}

resource "aws_instance" "react_app" {
  ami           = "ami-0f559c3642608c138"  # Amazon Linux 2 AMI 
  instance_type = "c7i-flex.large"

  security_groups = [aws_security_group.react_sg.name]

  user_data = <<-EOF
#!/bin/bash

# Force all output to a log file so we can read it on the webpage if it fails
exec > >(tee /var/log/user-data.log|logger -t user-data -s 2>/dev/console) 2>&1

sudo yum update -y
sudo amazon-linux-extras enable nginx1
sudo yum install -y nginx git
sudo systemctl start nginx
sudo systemctl enable nginx
              
# Install Node.js and npm (UPDATED TO NODE 20)
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo yum install -y nodejs
              
# Clone React App from GitHub
git clone https://github.com/Amodamendis/netflix-clone-cloud-mini-project-week-2.git /home/ec2-user/react-app
              
# Build React App
cd /home/ec2-user/react-app
npm install
npm run build
              
# Clear Nginx default files
sudo rm -rf /usr/share/nginx/html/*
              
# DIAGNOSTIC CHECK: Did the build actually create the 'dist' folder?
if [ -d "dist" ]; then
    # SUCCESS: Copy files and set permissions
    sudo cp -r dist/* /usr/share/nginx/html/
    sudo chown -R nginx:nginx /usr/share/nginx/html
    sudo chmod -R 755 /usr/share/nginx/html
else
    # FAILURE: Print the actual error log to the website screen!
    echo "<h1>React Build Failed!</h1><p>Here is the exact terminal error:</p><pre>$(tail -n 40 /var/log/user-data.log)</pre>" | sudo tee /usr/share/nginx/html/index.html
    sudo chown -R nginx:nginx /usr/share/nginx/html
fi

# Restart Nginx
sudo systemctl restart nginx
EOF

  tags = {
    Name = "ReactAppServer"
  }
}

resource "aws_security_group" "react_sg" {
  name        = "react_app_sg"
  description = "Allow HTTP and SSH access"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}