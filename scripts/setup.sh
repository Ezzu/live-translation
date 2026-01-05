#!/bin/bash

# Live Translation App - Setup Script
# This script automates the installation and setup process

set -e  # Exit on any error

# Print output functions
print_success() {
    echo "✓ $1"
}

print_error() {
    echo "✗ $1"
}

print_info() {
    echo "ℹ $1"
}

print_warning() {
    echo "⚠ $1"
}

print_header() {
    echo ""
    echo "========================================"
    echo "$1"
    echo "========================================"
    echo ""
}

# Check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check Node.js version
check_node_version() {
    if command_exists node; then
        NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
        if [ "$NODE_VERSION" -ge 18 ]; then
            print_success "Node.js version $(node -v) detected"
            return 0
        else
            print_error "Node.js version 18 or higher is required. Current version: $(node -v)"
            return 1
        fi
    else
        print_error "Node.js is not installed"
        return 1
    fi
}

# Check npm
check_npm() {
    if command_exists npm; then
        print_success "npm version $(npm -v) detected"
        return 0
    else
        print_error "npm is not installed"
        return 1
    fi
}

# Main setup function
main() {
    print_header "Live Translation App - Setup"
    
    # Step 1: Check prerequisites
    print_info "Step 1/6: Checking prerequisites..."
    
    if ! check_node_version; then
        print_error "Please install Node.js v18 or higher from https://nodejs.org/"
        exit 1
    fi
    
    if ! check_npm; then
        print_error "Please install npm"
        exit 1
    fi
    
    echo ""
    
    # Step 2: Install root dependencies
    print_info "Step 2/6: Installing backend dependencies..."
    if npm install; then
        print_success "Backend dependencies installed successfully"
    else
        print_error "Failed to install backend dependencies"
        exit 1
    fi
    
    echo ""
    
    # Step 3: Install client dependencies
    print_info "Step 3/6: Installing frontend dependencies..."
    cd client
    if npm install; then
        print_success "Frontend dependencies installed successfully"
    else
        print_error "Failed to install frontend dependencies"
        exit 1
    fi
    cd ..
    
    echo ""
    
    # Step 4: Set up environment variables
    print_info "Step 4/6: Setting up environment variables..."
    
    # Backend .env
    if [ ! -f .env ]; then
        if [ -f .env.example ]; then
            cp .env.example .env
            print_success "Created .env file from .env.example"
        else
            print_warning ".env.example not found, creating default .env"
            echo "PORT=4000" > .env
            print_success "Created default .env file"
        fi
    else
        print_warning ".env file already exists, skipping..."
    fi
    
    # Frontend .env
    if [ ! -f client/.env ]; then
        if [ -f client/.env.example ]; then
            cp client/.env.example client/.env
            print_success "Created client/.env file from client/.env.example"
        else
            print_warning "client/.env.example not found, creating default client/.env"
            echo "VITE_API_URL=http://localhost:4000" > client/.env
            print_success "Created default client/.env file"
        fi
    else
        print_warning "client/.env file already exists, skipping..."
    fi
    
    echo ""
    
    # Step 5: Install git hooks
    print_info "Step 5/6: Installing git hooks..."
    if [ -f scripts/install-hooks.sh ]; then
        if bash scripts/install-hooks.sh; then
            print_success "Git hooks installed successfully"
        else
            print_warning "Git hooks installation had issues, but continuing..."
        fi
    else
        print_warning "Git hooks installation script not found, skipping..."
    fi
    
    echo ""
    
    # Step 6: Verify setup
    print_info "Step 6/6: Verifying setup..."
    
    # Check if node_modules exist
    if [ -d "node_modules" ] && [ -d "client/node_modules" ]; then
        print_success "All dependencies are installed"
    else
        print_error "Some dependencies are missing"
        exit 1
    fi
    
    # Check if .env files exist
    if [ -f ".env" ] && [ -f "client/.env" ]; then
        print_success "Environment files are configured"
    else
        print_error "Some environment files are missing"
        exit 1
    fi
    
    echo ""
    print_header "Setup Complete!"
    
    echo ""
    print_success "Live Translation App is ready to use!"
    echo ""
    print_info "Starting the application..."
    echo ""
    
    # Start the application
    npm start
}

# Run main function
main "$@"
