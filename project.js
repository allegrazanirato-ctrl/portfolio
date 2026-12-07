document.addEventListener('DOMContentLoaded', function() {
    const projects = {
        albuquerque: {
            title: '´Connections´ - Albuquerque Foundation',
            year: '2025',
            category: 'Exhibition Design',
            folder: 'Albuquerque Foundation',
            preview: 'Fundação Albuquerque_Cosebelle_@FabianaTrudu_1.jpeg',
            images: [
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_2.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_3.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_4.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_5.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_6.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 7.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 8.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 9.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 10.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 11.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 12.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 13.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 14.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 15.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 16.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 17.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 18.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 19.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 20.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_21.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 22.jpeg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 23.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_ 24.jpg',
                'Fundação Albuquerque_Cosebelle_@FabianaTrudu_25.jpeg'
            ]
        },
        'mondo-cosmico': {
            title: 'Mondo Cosmico',
            year: '2025 onward',
            category: 'Interior Design',
            folder: 'Mondo Cosmico',
            preview: '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (1).png',
            images: [
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (1).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (2).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (3).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (4).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (5).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (6).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (7).png',
                '25_Mondo Cosmico_Cosebelle_Embaixada Architects_ (8).png'
            ]
        },
        haven: {
            title: 'Haven',
            year: '2023',
            category: 'Exhibition Design',
            folder: 'Haven',
            preview: 'Haven_James Newitt_Cosebelle_PH Bruno Lopes EGEAC_1.jpg',
            images: [
                'Haven_James Newitt_Cosebelle_PH Bruno Lopes EGEAC_2.jpg',
                'Haven_James Newitt_Cosebelle_PH Bruno Lopes EGEAC_3.jpg',
                'Haven_James Newitt_Cosebelle_Plan.png',
                'Haven_James Newitt_Cosebelle_Axo_1.png',
                'Haven_James Newitt_Cosebelle_Axo_2.png'
            ]
        },
        bulrush: {
            title: 'Bulrush Collection',
            year: '2023',
            category: 'Art Production',
            folder: 'Bulrush Collection',
            preview: 'BulRush Collection_Macheia_Cosebelle_PH Sanda Vuckovic_1.jpg',
            images: [
                'BulRush Collection_Macheia_Cosebelle_PH Sanda Vuckovic_2.jpg',
                'BulRush Collection_Macheia_Cosebelle_PH Sanda Vuckovic_3.jpg',
                'BulRush Collection_Macheia_Cosebelle_PH Sanda Vuckovic_4.jpg',
                'BulRush Collection_Macheia_Cosebelle_PH Sanda Vuckovic_5.jpg'
            ]
        },
        'skin-of-the-earth': {
            title: 'Skin Of The Earth',
            year: '2024',
            category: 'Art Production',
            folder: 'Skin Of The Earth',
            preview: 'Skin Of The Earth_Nat Loyola_Cosebelle_PH Francisco Baccaro_1.jpg',
            images: [
                'Skin Of The Earth_Nat Loyola_Cosebelle_PH Francisco Baccaro_2.jpg',
                'Skin Of The Earth_Nat Loyola_Cosebelle_PH Francisco Baccaro_3.jpg'
            ]
        },
        gingerline: {
            title: 'The Gingerline of Time',
            year: '2025',
            category: 'Exhibition Design',
            folder: 'The Gingerline of Time',
            preview: 'The Gingerline of Time_Cosebelle_HartwigArtFoundation_2025-03.png',
            images: [
                'The Gingerline of Time_Cosebelle_HartwigArtFoundation_2025-01.png',
                'The Gingerline of Time_Cosebelle_HartwigArtFoundation_2025-02.png',
                'The Gingerline of Time_Cosebelle_HartwigArtFoundation_2025-03.png'
            ]
        },
        'culture-industry': {
            title: 'Culture on Industry, Industry on Culture',
            year: '2019',
            category: 'Exhibition Design',
            folder: 'Culture On Industry, Industry on Culture',
            preview: 'Culture On Industry, Industry On Culture_0.optimized.png',
            imageDimensions: [2400, 3398],
            imageDimensionOverrides: {
                'Culture On Industry, Industry On Culture_7.optimized.png': [2400, 2228]
            },
            images: [
                'Culture On Industry, Industry On Culture_1.optimized.png',
                'Culture On Industry, Industry On Culture_2.optimized.png',
                'Culture On Industry, Industry On Culture_3.optimized.png',
                'Culture On Industry, Industry On Culture_4.optimized.png',
                'Culture On Industry, Industry On Culture_5.optimized.png',
                'Culture On Industry, Industry On Culture_6.optimized.png',
                'Culture On Industry, Industry On Culture_7.optimized.png',
                'Culture On Industry, Industry On Culture_8.optimized.png'
            ]
        },
        'public-spaces': {
            title: 'Things People Do In Public Spaces',
            year: '2022',
            category: 'Exhibition Design',
            folder: 'Things People Do In Public Spaces',
            preview: 'Things People Do In Public Space_Cosebelle_2022-01.png',
            images: [
                'Things People Do In Public Space_Cosebelle_2022-02.png'
            ]
        }
    };

    const projectCreditText = {
        albuquerque: 'Curator: Becky MacGuire\nGraphic Design: Ana Luísa Bouza\nExhibition Design: Cosebelle (Allegra Zanirato + Rebecca Billi)\nFabrication and Installation: FP Solution\nPhotography: Fabiana Trudu',
        haven: 'Artist: James Newitt\nCurator: Mattia Tosti\nStructure Production and Design: Allegra Zanirato (Cosebelle)\nFabrication and Installation: Bruno Gonçalves\nPhotography: Bruno Lopes (EGEAC)',
        bulrush: 'Design: Macheia\nProduction Development: Allegra Zanirato (Cosebelle)\nFabrication (metal parts): Paulo Sousa\nBulrush Artisan: Manuel Ferreira\nIncubator: Co/rizom\nPhotography: Sanda Vuckovic',
        'skin-of-the-earth': 'Artist: Nat Loyola\nCurator: Sofia Steinvorth\nDevelopment and Production: Allegra Zanirato (Cosebelle)\nFabrication and Installation: FP Solution\nPhotography: Francisco Baccaro',
        gingerline: 'Design Proposal: Cosebelle (Allegra Zanirato + Rebecca Billi)',
        'mondo-cosmico': 'Concept and Design: Cosebelle (Allegra Zanirato + Rebecca Billi) in collaboration with Embaixada\nClient: Undisclosed\nVisualizations: Cosebelle',
        'culture-industry': 'Final Master\'s Degree Project',
        'public-spaces': 'Competition Entry – Open House Zürich, 2022 Open Call by Kosmos Architects and Lechbinska Art Gallery\nConcept and Design: Cosebelle (Allegra Zanirato + Rebecca Billi)'
    };
    const projectDescriptionText = {
        'culture-industry': [
            'Intervening in the city of Porto means engaging with a vast urban landscape characterised by a strong industrial identity. Its urban fabric is composed of large-scale spaces and fragments inherited from the industrial era, many of which remain embedded within the contemporary city.',
            'The issue of urban regeneration is particularly relevant in the eastern outskirts of Porto, where the Campanhã Valley occupies a strategic position between the consolidated urban centre and the peripheral areas. Previous interventions in this territory have primarily addressed the lack of infrastructure, without overcoming the physical barrier created by the road network, which continues to separate Campanhã from the central urban fabric. Within this context lies the former Slaughterhouse of Porto: an abandoned industrial complex of approximately 25,000 square metres, adjacent to the railway line and disused for nearly two decades.',
            'This project proposes a strategy for the regeneration and adaptive reuse of the former industrial complex. It originates from the public competition for the development of the Campanhã Valley, which aims to promote urban rehabilitation and strengthen the relationship between the city centre and its peripheral areas.',
            'The proposal explores the relationship between urban voids and the city, particularly the peripheral city, often characterised by urban fragmentation and social vulnerability. These reflections are translated into an architectural intervention rooted in the historical and spatial identity of the territory.',
            'Through the concepts of fragmentation, absence, memory and identity, the project investigates the relationships that shape the urban environment and contribute to the understanding of place. From the programmatic choices aimed at enhancing local economic and cultural heritage to the design strategies informed by the area’s existing identity, the intervention engages with the history of the site. It seeks to establish a dialogue between the preservation of collective memory and the introduction of new architectural elements, maintaining a clear distinction between the existing and the contemporary. Ultimately, the project aims to translate these theoretical reflections into an architectural proposal in which theory and practice are inseparably connected.'
        ]
    };

    const projectKey = document.body.dataset.project || new URLSearchParams(window.location.search).get('project');
    const project = projectKey && projects[projectKey];
    const credits = document.getElementById('projectCredits');
    const gallery = document.getElementById('projectGallery');
    const back = document.getElementById('projectBack');
    const error = document.getElementById('projectError');

    if (!project) {
        error.textContent = 'This project could not be found.';
        error.hidden = false;
        gallery.hidden = true;
        return;
    }

    const projectDetails = `${project.year} · ${project.category}`;
    const projectCredits = projectCreditText[projectKey];
    credits.textContent = [project.title, projectDetails, projectCredits].filter(Boolean).join('\n');
    const descriptionParagraphs = projectDescriptionText[projectKey];
    if (descriptionParagraphs) {
        const description = document.createElement('div');
        description.className = 'project-description';
        descriptionParagraphs.forEach(function(text) {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            description.appendChild(paragraph);
        });
        gallery.before(description);
    }
    document.title = `${project.title} | Allegra Zanirato / Art production, Exhibition Design; Interiors`;
    back.href = `index.html#project-${projectKey}`;
    gallery.setAttribute('aria-label', `${project.title} project images`);
    if (projectKey === 'culture-industry') {
        gallery.classList.add('project-gallery--culture-industry');
    }

    let magnifier;
    const magnifierMedia = window.matchMedia('(min-width: 1025px) and (hover: hover) and (pointer: fine)');
    let prepareNearbyImages;
    if (projectKey === 'culture-industry') {
        magnifier = document.createElement('canvas');
        magnifier.className = 'project-gallery__magnifier';
        magnifier.setAttribute('aria-hidden', 'true');
        magnifier.hidden = true;
        document.body.appendChild(magnifier);

        const lensSize = 180;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        magnifier.width = lensSize * pixelRatio;
        magnifier.height = lensSize * pixelRatio;
        const context = magnifier.getContext('2d');
        let frame;
        let pointerX;
        let pointerY;
        const decodingImages = new WeakMap();
        const decodedImages = new WeakSet();

        function prepareImage(image) {
            if (!decodingImages.has(image)) {
                const decoded = image.decode().then(function() {
                    decodedImages.add(image);
                    scheduleMagnifier();
                    return true;
                }, function(error) {
                    console.error('Unable to decode project image:', image.src, error);
                    return false;
                });
                decodingImages.set(image, decoded);
            }
        }

        const imageObserver = new IntersectionObserver(function(entries) {
            if (!magnifierMedia.matches) return;
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    prepareImage(entry.target);
                    imageObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '1500px 0px' });

        prepareNearbyImages = function() {
            imageObserver.disconnect();
            if (magnifierMedia.matches) {
                gallery.querySelectorAll('.project-gallery__image').forEach(function(image) {
                    imageObserver.observe(image);
                });
            }
        };

        function hideMagnifier() {
            magnifier.hidden = true;
            if (frame !== undefined) {
                window.cancelAnimationFrame(frame);
                frame = undefined;
            }
        }

        function drawMagnifier() {
            frame = undefined;
            const image = document.elementFromPoint(pointerX, pointerY);
            if (!(image instanceof HTMLImageElement) || !gallery.contains(image) ||
                !magnifierMedia.matches || !image.complete || !image.naturalWidth || !context) {
                hideMagnifier();
                return;
            }
            if (!decodedImages.has(image)) {
                prepareImage(image);
                hideMagnifier();
                return;
            }

            const bounds = image.getBoundingClientRect();
            const zoom = 2;
            const sourceWidth = lensSize / zoom * image.naturalWidth / bounds.width;
            const sourceHeight = lensSize / zoom * image.naturalHeight / bounds.height;
            const sourceX = (pointerX - bounds.left) * image.naturalWidth / bounds.width - sourceWidth / 2;
            const sourceY = (pointerY - bounds.top) * image.naturalHeight / bounds.height - sourceHeight / 2;

            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, lensSize, lensSize);
            context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, lensSize, lensSize);
            magnifier.style.transform = `translate3d(${pointerX - lensSize / 2}px, ${pointerY - lensSize / 2}px, 0)`;
            magnifier.hidden = false;
        }

        function scheduleMagnifier() {
            if (pointerX !== undefined && frame === undefined) {
                frame = window.requestAnimationFrame(drawMagnifier);
            }
        }

        window.addEventListener('pointermove', function(event) {
            if (event.pointerType !== 'mouse') return;
            pointerX = event.clientX;
            pointerY = event.clientY;
            scheduleMagnifier();
        });
        document.addEventListener('pointerleave', function(event) {
            if (event.pointerType !== 'mouse') return;
            pointerX = undefined;
            hideMagnifier();
        });
        magnifierMedia.addEventListener('change', function() {
            hideMagnifier();
            prepareNearbyImages();
        });

        window.addEventListener('scroll', scheduleMagnifier, { passive: true });
        window.addEventListener('resize', scheduleMagnifier);
        window.addEventListener('blur', function() {
            pointerX = undefined;
            hideMagnifier();
        });
    }

    const imageNames = [project.preview].concat(project.images.filter(function(imageName) {
        return imageName !== project.preview;
    }).sort(function(a, b) {
        const aNumbers = a.match(/\d+/g) || [];
        const bNumbers = b.match(/\d+/g) || [];
        const sharedNumberCount = Math.min(aNumbers.length, bNumbers.length);

        for (let index = 0; index < sharedNumberCount; index += 1) {
            const difference = Number(aNumbers[index]) - Number(bNumbers[index]);
            if (difference !== 0) return difference;
        }

        return a.localeCompare(b, undefined, { sensitivity: 'base' });
    }));
    imageNames.forEach(function(imageName, index) {
        const image = document.createElement('img');
        image.className = 'project-gallery__image';
        if (project.imageDimensions) {
            const dimensions = project.imageDimensionOverrides[imageName] || project.imageDimensions;
            image.width = dimensions[0];
            image.height = dimensions[1];
        }
        image.src = `02_PROJECTS/${encodeURIComponent(project.folder)}/${encodeURIComponent(imageName)}`;
        image.alt = `${project.title}, image ${index + 1}`;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.addEventListener('load', function() {
            if (image.naturalWidth >= image.naturalHeight) {
                image.classList.add('project-gallery__image--landscape');
            }
        });
        gallery.appendChild(image);
    });
    if (prepareNearbyImages) {
        prepareNearbyImages();
    }
});
