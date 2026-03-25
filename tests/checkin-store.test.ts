// @vitest-environment node
import { describe, it, expect, beforeEach } from 'vitest';

import { useCheckInStore } from '../src/stores/checkin-store';

describe('checkin-store', () => {
  beforeEach(() => {
    useCheckInStore.getState().reset();
  });

  it('next() increments currentStep and sets direction to 1', () => {
    useCheckInStore.getState().next();
    const state = useCheckInStore.getState();
    expect(state.currentStep).toBe(1);
    expect(state.direction).toBe(1);
  });

  it('back() decrements currentStep and sets direction to -1', () => {
    useCheckInStore.setState({ currentStep: 3 });
    useCheckInStore.getState().back();
    const state = useCheckInStore.getState();
    expect(state.currentStep).toBe(2);
    expect(state.direction).toBe(-1);
  });

  it('back() does not go below 0', () => {
    useCheckInStore.setState({ currentStep: 0 });
    useCheckInStore.getState().back();
    expect(useCheckInStore.getState().currentStep).toBe(0);
  });

  it('next() advances past step 6 for completion flow', () => {
    useCheckInStore.setState({ currentStep: 6 });
    useCheckInStore.getState().next();
    expect(useCheckInStore.getState().currentStep).toBe(7);
  });

  it('setResponse() stores a StepResponse by stepId', () => {
    useCheckInStore
      .getState()
      .setResponse('close', { stepId: 'close', selections: ['Calm'] });
    const responses = useCheckInStore.getState().responses;
    expect(responses.get('close')).toEqual({
      stepId: 'close',
      selections: ['Calm'],
    });
  });

  it('setResponse() updates existing response for same stepId', () => {
    useCheckInStore
      .getState()
      .setResponse('close', { stepId: 'close', selections: ['Calm'] });
    useCheckInStore
      .getState()
      .setResponse('close', { stepId: 'close', selections: ['Focus'] });
    const responses = useCheckInStore.getState().responses;
    expect(responses.get('close')?.selections).toEqual(['Focus']);
  });

  it('reset() returns to initial state', () => {
    useCheckInStore.setState({ currentStep: 5, direction: -1 });
    useCheckInStore
      .getState()
      .setResponse('close', { stepId: 'close', selections: ['Calm'] });
    useCheckInStore.getState().reset();
    const state = useCheckInStore.getState();
    expect(state.currentStep).toBe(0);
    expect(state.direction).toBe(1);
    expect(state.responses.size).toBe(0);
  });

  it('goToStep() sets step and correct direction forward', () => {
    useCheckInStore.setState({ currentStep: 2 });
    useCheckInStore.getState().goToStep(5);
    const state = useCheckInStore.getState();
    expect(state.currentStep).toBe(5);
    expect(state.direction).toBe(1);
  });

  it('goToStep() sets step and correct direction backward', () => {
    useCheckInStore.setState({ currentStep: 5 });
    useCheckInStore.getState().goToStep(1);
    const state = useCheckInStore.getState();
    expect(state.currentStep).toBe(1);
    expect(state.direction).toBe(-1);
  });
});
