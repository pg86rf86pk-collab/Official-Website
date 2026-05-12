import re

def update_course_mask():
    with open('ai-talent.html', 'r', encoding='utf-8') as f:
        content = f.read()

    # The current mask is:
    # <div class="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/50 transition-colors duration-500"></div>
    
    old_mask = '<div class="absolute inset-0 bg-gray-900/40 group-hover:bg-gray-900/50 transition-colors duration-500"></div>'
    new_mask = '<div class="absolute inset-0 bg-gray-900/60 group-hover:bg-gray-900/75 transition-colors duration-500"></div>'
    
    content = content.replace(old_mask, new_mask)

    with open('ai-talent.html', 'w', encoding='utf-8') as f:
        f.write(content)
        
    print("Done")

update_course_mask()