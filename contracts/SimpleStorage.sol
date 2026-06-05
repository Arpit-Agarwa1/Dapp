// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SimpleStorage
 * @notice Beginner-friendly contract for intern integration practice.
 *         Exposes a single uint256 `x` that anyone can read or write,
 *         plus a couple of convenience helpers (increment, reset).
 * @dev Intentionally minimal. No access control on `setX` so the intern
 *      can freely call write methods from any wallet during testing.
 */
contract SimpleStorage {
    // Current stored value. Public auto-generates a getter `x()`.
    uint256 public x;

    // Address that last updated `x`. Useful to verify write txs from frontend.
    address public lastUpdatedBy;

    // Emitted whenever `x` changes. Lets the intern practice event listening.
    event ValueChanged(
        address indexed updater,
        uint256 oldValue,
        uint256 newValue
    );

    /**
     * @notice Deploy with an initial value for `x`.
     * @param initialValue The starting value to store in `x`.
     */
    constructor(uint256 initialValue) {
        x = initialValue;
        lastUpdatedBy = msg.sender;
        emit ValueChanged(msg.sender, 0, initialValue);
    }

    /**
     * @notice Update the stored value of `x`.
     * @param newValue The new value to store.
     */
    function setX(uint256 newValue) external {
        uint256 oldValue = x;
        x = newValue;
        lastUpdatedBy = msg.sender;
        emit ValueChanged(msg.sender, oldValue, newValue);
    }

    /**
     * @notice Read the current value of `x`.
     * @return The current stored value.
     */
    function getX() external view returns (uint256) {
        return x;
    }

    /**
     * @notice Increase `x` by 1. Handy for testing write txs without inputs.
     */
    function increment() external {
        uint256 oldValue = x;
        x = oldValue + 1;
        lastUpdatedBy = msg.sender;
        emit ValueChanged(msg.sender, oldValue, x);
    }

    /**
     * @notice Reset `x` back to zero.
     */
    function reset() external {
        uint256 oldValue = x;
        x = 0;
        lastUpdatedBy = msg.sender;
        emit ValueChanged(msg.sender, oldValue, 0);
    }
}
