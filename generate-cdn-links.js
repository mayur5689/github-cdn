#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * E-Commerce Image CDN Link Generator
 * Scans public folder and generates jsDelivr CDN URLs for all images
 */

class CDNLinkGenerator {
    constructor() {
        this.publicDir = path.join(__dirname, 'public');
        this.outputFile = path.join(__dirname, 'cdn-links.json');
        this.username = this.getGitHubUsername();
        this.repoName = 'ecom-image-cdn';
        this.branch = 'main';
        this.supportedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    }

    /**
     * Get GitHub username from git remote URL
     */
    getGitHubUsername() {
        try {
            const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
            
            // Handle different URL formats
            let username;
            if (remoteUrl.includes('github.com')) {
                if (remoteUrl.startsWith('https://')) {
                    // https://github.com/username/repo.git
                    username = remoteUrl.split('github.com/')[1].split('/')[0];
                } else if (remoteUrl.startsWith('git@')) {
                    // git@github.com:username/repo.git
                    username = remoteUrl.split(':')[1].split('/')[0];
                }
            }
            
            return username || 'yourusername';
        } catch (error) {
            console.warn('⚠️  Could not detect GitHub username. Using placeholder "yourusername"');
            console.warn('   Please replace "yourusername" in the generated URLs with your actual GitHub username');
            return 'yourusername';
        }
    }

    /**
     * Check if file is a supported image format
     */
    isImageFile(filename) {
        const ext = path.extname(filename).toLowerCase();
        return this.supportedExtensions.includes(ext);
    }

    /**
     * Recursively scan directory for images
     */
    scanDirectory(dirPath, relativePath = '') {
        const images = [];
        
        try {
            const items = fs.readdirSync(dirPath);
            
            for (const item of items) {
                const fullPath = path.join(dirPath, item);
                const itemRelativePath = path.join(relativePath, item);
                
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    // Recursively scan subdirectories
                    images.push(...this.scanDirectory(fullPath, itemRelativePath));
                } else if (stat.isFile() && this.isImageFile(item)) {
                    // Add image file
                    images.push({
                        file: itemRelativePath.replace(/\\/g, '/'), // Normalize path separators
                        url: this.generateCDNUrl(itemRelativePath.replace(/\\/g, '/')),
                        size: stat.size,
                        lastModified: stat.mtime.toISOString()
                    });
                }
            }
        } catch (error) {
            console.error(`❌ Error scanning directory ${dirPath}:`, error.message);
        }
        
        return images;
    }

    /**
     * Generate jsDelivr CDN URL for a file
     */
    generateCDNUrl(filePath) {
        return `https://cdn.jsdelivr.net/gh/${this.username}/${this.repoName}@${this.branch}/public/${filePath}`;
    }

    /**
     * Format file size in human readable format
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    /**
     * Generate statistics about the images
     */
    generateStats(images) {
        const stats = {
            totalImages: images.length,
            totalSize: images.reduce((sum, img) => sum + img.size, 0),
            folders: {},
            formats: {}
        };

        images.forEach(img => {
            // Count by folder
            const folder = img.file.split('/')[0];
            stats.folders[folder] = (stats.folders[folder] || 0) + 1;

            // Count by format
            const ext = path.extname(img.file).toLowerCase();
            stats.formats[ext] = (stats.formats[ext] || 0) + 1;
        });

        return stats;
    }

    /**
     * Main execution function
     */
    async generate() {
        console.log('🚀 Starting CDN Link Generation...\n');

        // Check if public directory exists
        if (!fs.existsSync(this.publicDir)) {
            console.error('❌ Public directory not found:', this.publicDir);
            process.exit(1);
        }

        console.log('📁 Scanning directory:', this.publicDir);
        console.log('👤 GitHub Username:', this.username);
        console.log('📦 Repository:', this.repoName);
        console.log('🌿 Branch:', this.branch);
        console.log('');

        // Scan for images
        const images = this.scanDirectory(this.publicDir);

        if (images.length === 0) {
            console.log('⚠️  No images found in the public directory');
            return;
        }

        // Generate statistics
        const stats = this.generateStats(images);

        // Create output object
        const output = {
            generated: new Date().toISOString(),
            username: this.username,
            repository: this.repoName,
            branch: this.branch,
            baseUrl: `https://cdn.jsdelivr.net/gh/${this.username}/${this.repoName}@${this.branch}/public/`,
            stats: {
                ...stats,
                totalSizeFormatted: this.formatFileSize(stats.totalSize)
            },
            images: images
        };

        // Write to file
        try {
            fs.writeFileSync(this.outputFile, JSON.stringify(output, null, 2));
            console.log('✅ CDN links generated successfully!');
            console.log('📄 Output file:', this.outputFile);
            console.log('');
            
            // Display statistics
            console.log('📊 Statistics:');
            console.log(`   Total Images: ${stats.totalImages}`);
            console.log(`   Total Size: ${this.formatFileSize(stats.totalSize)}`);
            console.log('   By Folder:');
            Object.entries(stats.folders).forEach(([folder, count]) => {
                console.log(`     ${folder}: ${count} images`);
            });
            console.log('   By Format:');
            Object.entries(stats.formats).forEach(([format, count]) => {
                console.log(`     ${format}: ${count} images`);
            });
            console.log('');

            // Show sample URLs
            console.log('🔗 Sample CDN URLs:');
            images.slice(0, 3).forEach(img => {
                console.log(`   ${img.url}`);
            });
            
            if (images.length > 3) {
                console.log(`   ... and ${images.length - 3} more`);
            }

            console.log('');
            console.log('🎉 Ready to use! Copy the URLs from cdn-links.json');
            
            if (this.username === 'yourusername') {
                console.log('');
                console.log('⚠️  IMPORTANT: Replace "yourusername" with your actual GitHub username in the URLs!');
            }

        } catch (error) {
            console.error('❌ Error writing output file:', error.message);
            process.exit(1);
        }
    }
}

// Run the generator
if (require.main === module) {
    const generator = new CDNLinkGenerator();
    generator.generate().catch(error => {
        console.error('❌ Fatal error:', error.message);
        process.exit(1);
    });
}

module.exports = CDNLinkGenerator;