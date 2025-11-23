import { useState, useEffect, useRef, useMemo } from 'react';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import MenuSection from './components/MenuSection';
import Lightbox from './components/Lightbox';
import Footer from './components/Footer';
import { Language, MenuItem, MenuCategory } from './types';
import { menuDataMultilang } from './data/menuDataMultilang';

function App() {
    const [currentLanguage, setCurrentLanguage] = useState<Language>('tr');
    const [activeCategory, setActiveCategory] = useState(0);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const sectionsRef = useRef<HTMLElement[]>([]);

    const translatedMenu: MenuCategory[] = useMemo(() => {
        return menuDataMultilang.map(categoryData => ({
            category: categoryData.category[currentLanguage],
            items: categoryData.items.map(item => ({
                name: item.name[currentLanguage],
                price: item.price,
                image: item.image,
                description: item.description[currentLanguage],
                detailedDescription: item.detailedDescription[currentLanguage]
            }))
        }));
    }, [currentLanguage]);

    useEffect(() => {
        localStorage.setItem('language', currentLanguage);
        document.documentElement.lang = currentLanguage;
    }, [currentLanguage]);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const offset = window.innerHeight * 0.3;

            let current = 0;
            sectionsRef.current.forEach((section: HTMLElement, index: number) => {
                if (section) {
                    const sectionTop = section.offsetTop;
                    if (scrollY >= sectionTop - offset) {
                        current = index;
                    }
                }
            });

            if (scrollY < 100) {
                current = 0;
            }

            setActiveCategory(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleCategoryClick = (index: number) => {
        const section = sectionsRef.current[index];
        if (section) {
            const headerOffset = 120;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <>
            <Header currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
            <CategoryNav
                categories={translatedMenu}
                activeCategory={activeCategory}
                onCategoryClick={handleCategoryClick}
            />
            <main className="container menu-content">
                {translatedMenu.map((section: MenuCategory, index: number) => (
                    <div
                        key={index}
                        ref={(el: HTMLDivElement | null) => {
                            if (el) sectionsRef.current[index] = el;
                        }}
                    >
                        <MenuSection
                            section={section}
                            index={index}
                            onItemClick={setSelectedItem}
                        />
                    </div>
                ))}
            </main>
            <Footer currentLanguage={currentLanguage} />
            <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
        </>
    );
}

export default App;
