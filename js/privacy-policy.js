// Download Privacy Policy Function
function downloadPrivacyPolicy() {
    // Get all the text content from the policy sections
    const policySections = document.querySelectorAll('.policy-section');
    let policyText = 'ADVENTURE GEAR - PRIVACY POLICY\n\n';
    
    // Add each section to the text
    policySections.forEach(section => {
        const heading = section.querySelector('h2').textContent;
        let content = section.textContent.replace(heading, '').trim();
        
        policyText += `${heading}\n${'='.repeat(heading.length)}\n${content}\n\n`;
    });
    
    // Create a Blob with the text
    const blob = new Blob([policyText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    // Create a temporary link and trigger the download
    const a = document.createElement('a');
    a.href = url;
    a.download = 'adventure-gear-privacy-policy.txt';
    document.body.appendChild(a);
    a.click();
    
    // Clean up
    setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }, 0);
}

// Initialize any other page-specific JavaScript here
document.addEventListener('DOMContentLoaded', function() {
    // Any initialization code when the page loads
});
