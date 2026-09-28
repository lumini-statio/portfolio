import { useMemo } from 'react';
import SectionHeader from '../atoms/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import Button from '../atoms/Button';
import styles from './styles/Projects.module.css';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Projects = () => {
    const {t} = useTranslation();
    const projects = t('projects-page', { returnObjects: true });
    const projectsArray = projects.projects;
    
    const categoryOrder = [
        'Backend',
        'AI / ML',
        'Full Stack',
        'Frontend',
        'Desktop',
        'Automation',
        'CLI'
    ];

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(projectsArray.map(p => p.category)));
        return uniqueCategories.sort((a, b) => {
            const indexA = categoryOrder.indexOf(a);
            const indexB = categoryOrder.indexOf(b);
            return (indexA === -1 ? categoryOrder.length : indexA) - (indexB === -1 ? categoryOrder.length : indexB);
        });
    }, []);

    return (
        <section className={`section ${styles.projectsSection}`}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.headingWrapper}>
                        <SectionHeader label={t("projects-page.portfolio")} title={t("projects-page.title")} />
                    </div>
                    <Button href="/#hero" variant="primary" className={styles.backButton}>
                        <ArrowLeft size={16} /> {t("general.back")}
                    </Button>
                </div>

                <div className={styles.content}>
                    {categories.map(category => (
                        <div key={category} className={styles.categoryGroup}>
                            <h3 className={styles.categoryTitle}>{category}</h3>
                            <div className={styles.grid}>
                                {projectsArray
                                    .filter(project => project["category"] === category)
                                    .map(project => (
                                        <ProjectCard
                                            key={project["id"]}
                                            title={project["title"]}
                                            description={project["description"]}
                                            tags={project["tags"]}
                                            github={project["github"]}
                                            web={project["web"]}
                                            category={project["category"]}
                                        />
                                    ))}
                            </div>
                        </div>
                    ))}
                    <Button href="/#hero" variant="primary" className={styles.backButton}>
                        <ArrowLeft size={16} /> {t("projects-page.back")}
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Projects;

