import { createContext, useContext, useState, ReactNode } from 'react';

interface PollContextType {
    isOpen: boolean;
    openPoll: () => void;
    closePoll: () => void;
}

const PollContext = createContext<PollContextType | undefined>(undefined);

export function PollProvider({ children }: { children: ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    const openPoll = () => setIsOpen(true);
    const closePoll = () => setIsOpen(false);

    return (
        <PollContext.Provider value={{ isOpen, openPoll, closePoll }}>
            {children}
        </PollContext.Provider>
    );
}

export function usePoll() {
    const context = useContext(PollContext);
    if (context === undefined) {
        throw new Error('usePoll must be used within a PollProvider');
    }
    return context;
}
