interface toolsItem {
    navTitle: string;
    title: string;
    prefix?: string;
    link?: string;
}

interface moduleItem {
    prefix?: string;
    icon?: string;
    title: string;
    tools: Array<toolsItem>;
}
