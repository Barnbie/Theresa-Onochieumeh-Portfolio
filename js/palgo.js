// Flow Tab Switching
        function switchFlow(flowType) {
            const tabs = document.querySelectorAll('.flow-tab');
            const contents = document.querySelectorAll('.flow-content');
            
            tabs.forEach(tab => tab.classList.remove('active'));
            contents.forEach(content => content.classList.remove('active'));
            
            if (flowType === 'user') {
                tabs[0].classList.add('active');
                document.getElementById('user-flow').classList.add('active');
            } else {
                tabs[1].classList.add('active');
                document.getElementById('pal-flow').classList.add('active');
            }
        }
        
        // Scroll Animation
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        document.addEventListener('DOMContentLoaded', function() {
            const fadeElements = document.querySelectorAll('.fade-in');
            fadeElements.forEach(el => observer.observe(el));
        });
