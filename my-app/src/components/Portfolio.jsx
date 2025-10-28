import React, { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';

class Portfolio extends Component {
    constructor(props) {
        super(props);


        this.state = {
            selectedFilter: 'All',
            projects: [
                {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/mon.jpg",
                    category: "Business Cards"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/codystretch.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_003.jpg",
                    category: "Business Cards"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290.png",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/200.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
                    category: "Business Cards"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_1.png",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_2.png",
                    category: "Flayers"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/the_ninetys_brand.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/dia.jpg",
                    category: "Business Cards"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/emi_haze.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/transmission.jpg",
                    category: "Business Cards"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/Triangle_350x197_1.jpg",
                    category: "Websites"
                }, {
                    img: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/filter/img/place200x290_3.png",
                    category: "Flayers"
                }
            ]
        };
    }

    // Обработчик выбора фильтра
    handleSelectFilter = (filter) => {
        this.setState({
            selectedFilter: filter
        });
    }

    // Получаем отфильтрованные проекты
    getFilteredProjects = () => {
        const { selectedFilter, projects } = this.state;

        if (selectedFilter === 'All') {
            return projects; // показываем все проекты
        }

        // Фильтруем по категории
        return projects.filter(project => project.category === selectedFilter);
    }

    // Получаем список всех фильтров
    getFilters = () => {
        const { projects } = this.state;

        // Получаем уникальные категории из проектов
        const categories = [...new Set(projects.map(project => project.category))];

        // Добавляем фильтр "All" в начало
        return ['All', ...categories];
    }

    render() {
        const { selectedFilter } = this.state;
        const filteredProjects = this.getFilteredProjects();
        const filters = this.getFilters();

        return (
            <div className="portfolio">
                <Toolbar
                    filters={filters}
                    selected={selectedFilter}
                    onSelectFilter={this.handleSelectFilter}
                />
                <ProjectList projects={filteredProjects} />
            </div>
        );
    }
}

export default Portfolio;
